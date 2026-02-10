"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { CollapsibleSection } from "../collapsible-section";
import { AgentFormData } from "@/types/agent";

interface CallScriptSectionProps {
    errorCount?: number;
}

export function CallScriptSection({ errorCount }: CallScriptSectionProps) {
    const { control, formState: { errors }, watch } = useFormContext<AgentFormData>();
    const callScript = watch("callScript") || "";

    return (
        <CollapsibleSection
            title="Call Script"
            description="What would you like the AI agent to say during the call?"
            badge={errorCount}
        >
            <div className="space-y-2">
                <Controller
                    name="callScript"
                    control={control}
                    render={({ field }) => (
                        <Textarea
                            {...field}
                            placeholder="Write your call script here..."
                            rows={6}
                            maxLength={20000}
                            aria-invalid={!!errors.callScript}
                        />
                    )}
                />
                <div className="flex justify-between items-center">
                    {errors.callScript && <p className="text-xs text-destructive">{errors.callScript.message}</p>}
                    <p className="text-xs text-muted-foreground ml-auto">
                        {callScript.length}/20000
                    </p>
                </div>
            </div>
        </CollapsibleSection>
    );
}
