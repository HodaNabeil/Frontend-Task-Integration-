"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { CollapsibleSection } from "../collapsible-section";
import { AgentFormData } from "@/types/agent";

interface ServiceDescriptionSectionProps {
    errorCount?: number;
}

export function ServiceDescriptionSection({ errorCount }: ServiceDescriptionSectionProps) {
    const { control, formState: { errors }, watch } = useFormContext<AgentFormData>();
    const serviceDescription = watch("serviceDescription") || "";

    return (
        <CollapsibleSection
            title="Service/Product Description"
            description="Add a knowledge base about your service or product."
            badge={errorCount}
        >
            <div className="space-y-2">
                <Controller
                    name="serviceDescription"
                    control={control}
                    render={({ field }) => (
                        <Textarea
                            {...field}
                            placeholder="Describe your service or product..."
                            rows={6}
                            maxLength={20000}
                            aria-invalid={!!errors.serviceDescription}
                        />
                    )}
                />
                <div className="flex justify-between items-center">
                    {errors.serviceDescription && <p className="text-xs text-destructive">{errors.serviceDescription.message}</p>}
                    <p className="text-xs text-muted-foreground ml-auto">
                        {serviceDescription.length}/20000
                    </p>
                </div>
            </div>
        </CollapsibleSection>
    );
}
