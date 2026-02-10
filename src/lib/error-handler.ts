import axios, { AxiosError } from "axios";
import { toast } from "sonner";

export type ValidationErrors = Record<string, string[]>;

export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const data = error.response?.data as any;

        if (data?.message) return data.message;
        if (data?.error) return data.error;
        if (error.message === "Network Error") return "فشل الاتصال بالخادم. تحقق من الإنترنت.";
        if (error.code === "ECONNABORTED") return "انتهت مهلة الطلب. حاول مرة أخرى.";

        return error.message || "حدث خطأ غير متوقع";
    }

    if (error instanceof Error) return error.message;
    if (typeof error === "string") return error;

    return "حدث خطأ غير متوقع";
}

export function getValidationErrors(error: unknown): ValidationErrors | null {
    if (!axios.isAxiosError(error)) return null;

    const data = error.response?.data as any;
    if (!Array.isArray(data?.errors)) return null;

    return data.errors.reduce((acc: ValidationErrors, { field, message }: any) => {
        if (!acc[field]) acc[field] = [];
        acc[field].push(message);
        return acc;
    }, {});
}

export function getErrorStatusCode(error: unknown): number | null {
    return axios.isAxiosError(error) ? error.response?.status ?? null : null;
}

/* =======================================
   Status Check Helpers
======================================= */
export const isValidationError = (error: unknown) => getErrorStatusCode(error) === 422;
export const isUnauthorizedError = (error: unknown) => getErrorStatusCode(error) === 401;
export const isForbiddenError = (error: unknown) => getErrorStatusCode(error) === 403;
export const isNotFoundError = (error: unknown) => getErrorStatusCode(error) === 404;
export const isServerError = (error: unknown) => {
    const status = getErrorStatusCode(error);
    return status !== null && status >= 500;
};

/* =======================================
   Logging & Auth
======================================= */
function logError(error: unknown) {
    console.error("API Error:", error);
}

function handleAuthError(error: unknown) {
    if (!isUnauthorizedError(error)) return;
    toast.error("انتهت الجلسة. يرجى تسجيل الدخول مرة أخرى.");
    // مثال: window.location.href = "/login";
}

/* =======================================
   Global Error Handlers
======================================= */
export function handleApiError(error: unknown, options?: { customMessage?: string; silent?: boolean }) {
    const message = options?.customMessage ?? getErrorMessage(error);

    handleAuthError(error);

    if (!options?.silent) toast.error(message);

    logError(error);
}

export function handleFormError(error: unknown): ValidationErrors | null {
    const validationErrors = getValidationErrors(error);

    if (validationErrors) {
        const firstField = Object.keys(validationErrors)[0];
        if (firstField) toast.error(validationErrors[firstField][0]);
        logError(error);
        return validationErrors;
    }

    handleApiError(error);
    return null;
}

