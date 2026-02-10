import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { handleApiError } from "@/lib/error-handler";
import { agentApi } from "../services/agentApi";
import { CreateAgentPayload, Agent, TestCallPayload, Attachment } from "@/types/agent";

export function useCreateAgent() {
    return useMutation({
        mutationFn: (data: CreateAgentPayload) => agentApi.createAgent(data),
        onSuccess: () => {
            toast.success("Agent created successfully!");
        },
        onError: (err) => {
            handleApiError(err);
        },
    });
}

export function useUpdateAgent() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<Agent> }) =>
            agentApi.updateAgent(id, data),
        onSuccess: (data, variables) => {
            toast.success("Agent updated successfully!");
            queryClient.invalidateQueries({ queryKey: ["agent", variables.id] });
        },
        onError: (err) => {
            handleApiError(err);
        },
    });
}

export function useUploadFile() {
    return useMutation({
        mutationFn: async (file: File): Promise<Attachment> => {
            // Step 1: Get signed URL
            const { key, signedUrl } = await agentApi.getUploadUrl();

            // Step 2: Upload to signed URL
            await agentApi.uploadFileToSignedUrl(signedUrl, file);

            // Step 3: Register the attachment
            const attachment = await agentApi.registerAttachment({
                key,
                fileName: file.name,
                fileSize: file.size,
                mimeType: file.type || "application/octet-stream",
            });

            return attachment;
        },
        onError: (err) => {
            handleApiError(err);
        },
    });
}

export function useUploadFiles() {
    const { mutateAsync: uploadFile, isPending: isLoading } = useUploadFile();

    const uploadFiles = async (files: File[]): Promise<string[]> => {
        const ids: string[] = [];
        try {
            for (let i = 0; i < files.length; i++) {
                const attachment = await uploadFile(files[i]);
                ids.push(attachment.id);
            }
            return ids;
        } catch (err: any) {
            throw err;
        }
    };

    return { uploadFiles, isLoading };
}

export function useTestCall() {
    return useMutation({
        mutationFn: ({ agentId, data }: { agentId: string; data: TestCallPayload }) =>
            agentApi.startTestCall(agentId, data),
        onSuccess: () => {
            toast.success("Test call initiated!");
        },
        onError: (err) => {
            handleApiError(err);
        },
    });
}
