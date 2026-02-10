import { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface FormSelectProps<T> {
    label?: string;
    value: string | undefined;
    onValueChange: (value: string) => void;
    options: T[] | undefined;
    placeholder: string;
    required?: boolean;
    getOptionId: (item: T) => string;
    getOptionValue: (item: T) => string;
    renderLabel: (item: T) => ReactNode;
    isLoading?: boolean;
    disabled?: boolean;
    error?: string;
    className?: string;
}

export function FormSelect<T>({
    label,
    value,
    onValueChange,
    options,
    placeholder,
    required = false,
    getOptionId,
    getOptionValue,
    renderLabel,
    isLoading = false,
    disabled = false,
    error,
    className,
}: FormSelectProps<T>) {
    return (
        <div className={cn("space-y-2", className)}>
            {label && (
                <Label className={cn(error && "text-destructive")}>
                    {label} {required && <span className="text-destructive">*</span>}
                </Label>
            )}
            <Select value={value} onValueChange={onValueChange} disabled={isLoading || disabled}>
                <SelectTrigger className={cn("w-full", error && "border-destructive")}>
                    <SelectValue placeholder={isLoading ? "Loading..." : placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {options?.map((item) => (
                        <SelectItem key={getOptionId(item)} value={getOptionValue(item)}>
                            {renderLabel(item)}
                        </SelectItem>
                    ))}
                    {(!options || options.length === 0) && !isLoading && (
                        <div className="p-2 text-sm text-muted-foreground text-center">
                            No options available
                        </div>
                    )}
                </SelectContent>
            </Select>
            {error && <p className="text-xs text-destructive font-medium">{error}</p>}
        </div>
    );
}
