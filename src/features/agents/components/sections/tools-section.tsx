"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldTitle
} from "@/components/ui/field";
import { CollapsibleSection } from "../collapsible-section";
import { AgentFormData } from "@/types/agent";

export function ToolsSection() {
    const { control } = useFormContext<AgentFormData>();

    return (
        <CollapsibleSection
            title="Tools"
            description="Tools that allow the AI agent to perform call-handling actions and manage session control."
        >
            <FieldGroup className="w-full">
                <Controller
                    name="tools.allowHangUp"
                    control={control}
                    render={({ field }) => (
                        <FieldLabel htmlFor="switch-hangup">
                            <Field orientation="horizontal" className="items-center">
                                <FieldContent>
                                    <FieldTitle>Allow hang up</FieldTitle>
                                    <FieldDescription>Select if you would like to allow the agent to hang up</FieldDescription>
                                </FieldContent>
                                <Switch id="switch-hangup" checked={field.value} onCheckedChange={field.onChange} />
                            </Field>
                        </FieldLabel>
                    )}
                />
                <Controller
                    name="tools.allowCallback"
                    control={control}
                    render={({ field }) => (
                        <FieldLabel htmlFor="switch-callback">
                            <Field orientation="horizontal" className="items-center">
                                <FieldContent>
                                    <FieldTitle>Allow callback</FieldTitle>
                                    <FieldDescription>Select if you would like to allow the agent to make callbacks</FieldDescription>
                                </FieldContent>
                                <Switch id="switch-callback" checked={field.value} onCheckedChange={field.onChange} />
                            </Field>
                        </FieldLabel>
                    )}
                />
                <Controller
                    name="tools.liveTransfer"
                    control={control}
                    render={({ field }) => (
                        <FieldLabel htmlFor="switch-transfer">
                            <Field orientation="horizontal" className="items-center">
                                <FieldContent>
                                    <FieldTitle>Live transfer</FieldTitle>
                                    <FieldDescription>Select if you want to transfer the call to a human agent</FieldDescription>
                                </FieldContent>
                                <Switch id="switch-transfer" checked={field.value} onCheckedChange={field.onChange} />
                            </Field>
                        </FieldLabel>
                    )}
                />
            </FieldGroup>
        </CollapsibleSection>
    );
}
