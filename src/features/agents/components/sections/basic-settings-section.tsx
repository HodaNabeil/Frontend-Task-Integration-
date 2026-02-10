"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { FormSelect } from "../form-select";
import { CollapsibleSection } from "../collapsible-section";
import { AgentFormData, Language, Voice, Prompt, Model } from "@/types/agent";
import { useLanguages, useVoices, usePrompts, useModels } from "../../hooks/useagentsQueries";
import { useEffect } from "react";

interface BasicSettingsSectionProps {
    errorCount: number;
}

export function BasicSettingsSection({ errorCount }: BasicSettingsSectionProps) {
    const { control, formState: { errors }, watch, setValue, getValues } = useFormContext<AgentFormData>();

    const { data: languages = [] } = useLanguages();
    const { data: voices = [] } = useVoices();
    const { data: prompts = [] } = usePrompts();
    const { data: models = [] } = useModels();

    const selectedLanguage = watch("language");

    useEffect(() => {
        if (!voices) return;
        const validVoices = voices.filter((v: Voice) => v.language === selectedLanguage);
        const currentVoice = getValues("voice");
        const isCurrentVoiceValid = validVoices.some((v: Voice) => v.id === currentVoice);
        if (!isCurrentVoiceValid) {
            setValue("voice", validVoices[0]?.id ?? "");
        }
    }, [selectedLanguage, voices, setValue, getValues]);

    return (
        <CollapsibleSection
            title="Basic Settings"
            description="Add some information about your agent to get started."
            badge={errorCount}
            defaultOpen
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Agent Name</Label>
                    <Controller
                        name="name"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                id="name"
                                placeholder="e.g. Sales Assistant"
                                aria-invalid={!!errors.name}
                            />
                        )}
                    />
                    {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Controller
                        name="description"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                id="description"
                                placeholder="Describe what this agent does..."
                                aria-invalid={!!errors.description}
                            />
                        )}
                    />
                    {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
                </div>

                <Controller
                    name="callType"
                    control={control}
                    render={({ field }) => (
                        <FormSelect
                            label="Call Type"
                            value={field.value}
                            onValueChange={field.onChange}
                            options={[
                                { id: "inbound", label: "Inbound (Receive Calls)", value: "inbound" },
                                { id: "outbound", label: "Outbound (Make Calls)", value: "outbound" },
                            ]}
                            placeholder="Select call type"
                            getOptionId={(opt) => opt.id}
                            getOptionValue={(opt) => opt.value}
                            renderLabel={(opt) => opt.label}
                            error={errors.callType?.message}
                        />
                    )}
                />

                <Controller
                    name="language"
                    control={control}
                    render={({ field }) => (
                        <FormSelect
                            label="Language"
                            value={field.value}
                            onValueChange={field.onChange}
                            options={languages}
                            placeholder="Select language"
                            getOptionId={(lang: Language) => lang.id}
                            getOptionValue={(lang: Language) => lang.code}
                            renderLabel={(lang: Language) => lang.name}
                            error={errors.language?.message}
                        />
                    )}
                />

                <Controller
                    name="voice"
                    control={control}
                    render={({ field }) => {
                        const filteredVoices = selectedLanguage
                            ? voices?.filter((v: Voice) => v.language === selectedLanguage)
                            : voices;
                        const noVoices = !!selectedLanguage && (!filteredVoices || filteredVoices.length === 0);


                        return (
                            <FormSelect
                                label="Voice"
                                value={field.value}
                                onValueChange={(val) => {
                                    field.onChange(val);
                                    const selectedVoice = voices?.find((v: Voice) => v.id === val);
                                    if (selectedVoice && selectedVoice.language !== selectedLanguage) {
                                        setValue("language", selectedVoice.language);
                                    }
                                }}
                                options={noVoices ? [] : filteredVoices}
                                placeholder={noVoices ? "No voices available for this language" : "Select voice (auto-sets language)"}
                                disabled={noVoices}
                                getOptionId={(v: Voice) => v.id}
                                getOptionValue={(v: Voice) => v.id}
                                renderLabel={(v: Voice) => (
                                    <div className="flex items-center justify-between w-full gap-2">
                                        <div className="flex items-center gap-2">
                                            <span>{v.name}</span>
                                            {!selectedLanguage && (
                                                <span className="text-[10px] text-muted-foreground uppercase bg-muted px-1 rounded">
                                                    {v.language}
                                                </span>
                                            )}
                                        </div>
                                        <Badge variant="outline" className="text-[10px] px-1 py-0 h-4">
                                            {v.tag}
                                        </Badge>
                                    </div>
                                )}
                                error={errors.voice?.message}
                            />
                        );
                    }}
                />

                <Controller
                    name="prompt"
                    control={control}
                    render={({ field }) => (
                        <FormSelect
                            label="Prompt"
                            value={field.value}
                            onValueChange={field.onChange}
                            options={prompts}
                            placeholder="Select prompt"
                            getOptionId={(p: Prompt) => p.id}
                            getOptionValue={(p: Prompt) => p.id}
                            renderLabel={(p: Prompt) => p.name}
                            error={errors.prompt?.message}
                        />
                    )}
                />

                <Controller
                    name="model"
                    control={control}
                    render={({ field }) => (
                        <FormSelect
                            label="Model"
                            value={field.value}
                            onValueChange={field.onChange}
                            options={models}
                            placeholder="Select model"
                            getOptionId={(m: Model) => m.id}
                            getOptionValue={(m: Model) => m.id}
                            renderLabel={(m: Model) => m.name}
                            error={errors.model?.message}
                        />
                    )}
                />

                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div className="space-y-4">
                        <Controller
                            name="latency"
                            control={control}
                            render={({ field }) => (
                                <>
                                    <Label>Latency ({field.value.toFixed(1)}s)</Label>
                                    <Slider
                                        value={[field.value]}
                                        onValueChange={(val) => field.onChange(val[0])}
                                        min={0.3}
                                        max={1}
                                        step={0.1}
                                    />
                                </>
                            )}
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>0.3s</span>
                            <span>1.0s</span>
                        </div>
                        {errors.latency && <p className="text-xs text-destructive mt-1">
                            {errors.latency.message}</p>}
                    </div>

                    <div className="space-y-4">
                        <Controller
                            name="speed"
                            control={control}
                            render={({ field }) => (
                                <>
                                    <Label>Speed ({field.value}%)</Label>
                                    <Slider
                                        value={[field.value]}
                                        onValueChange={(val) => field.onChange(val[0])}
                                        min={90}
                                        max={130}
                                        step={1}
                                    />
                                </>
                            )}
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>90%</span>
                            <span>130%</span>
                        </div>
                        {errors.speed && <p className="text-xs text-destructive mt-1">{errors.speed.message}</p>}
                    </div>
                </div>
            </div>
        </CollapsibleSection>
    );
}
