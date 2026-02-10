"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm, FormProvider } from "react-hook-form";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { useCreateAgent, useUpdateAgent, useUploadFiles } from "../hooks/useAgentsMutations";
import { Agent, AgentFormData } from "@/types/agent";
import { agentSchema } from "@/validators/agent";

// Sections
import { BasicSettingsSection } from "./sections/basic-settings-section";
import { CallScriptSection } from "./sections/call-script-section";
import { ServiceDescriptionSection } from "./sections/service-description-section";
import { ReferenceDataSection } from "./sections/reference-data-section";
import { ToolsSection } from "./sections/tools-section";
import { handleApiError } from "@/lib/error-handler";

interface AgentFormProps {
  agent?: Agent;
}

export function AgentForm({ agent }: AgentFormProps) {
  const router = useRouter();
  const { mutateAsync: createAgent, isPending: isCreating } = useCreateAgent();
  const { mutateAsync: updateAgent, isPending: isUpdating } = useUpdateAgent();
  const { uploadFiles, isLoading: isUploading } = useUploadFiles();

  const isSaving = isCreating || isUpdating || isUploading;

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const methods = useForm<AgentFormData>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      name: agent?.name ?? "",
      description: agent?.description ?? "",
      callType: agent?.callType ?? "inbound",
      language: agent?.language ?? "",
      voice: agent?.voice ?? "",
      prompt: agent?.prompt ?? "",
      model: agent?.model ?? "",
      latency: agent?.latency ?? 0.5,
      speed: agent?.speed ?? 110,
      callScript: agent?.callScript ?? "",
      serviceDescription: agent?.serviceDescription ?? "",
      attachments: agent?.attachments ?? [],
      tools: agent?.tools ?? {
        allowHangUp: false,
        allowCallback: false,
        liveTransfer: false,
      },
    },
  });

  const { handleSubmit, formState: { errors }, setValue, reset } = methods;

  // Calculate error count for sections
  const basicSettingsErrorCount = Object.keys(errors).filter(key =>
    ["name", "description", "callType", "language", "voice", "prompt", "model", "latency", "speed"].includes(key)
  ).length;

  const callScriptErrorCount = errors.callScript ? 1 : 0;
  const serviceDescriptionErrorCount = errors.serviceDescription ? 1 : 0;

  const onSubmit = async (data: AgentFormData) => {
    let currentAttachments = [...data.attachments];

    if (selectedFiles.length > 0) {
      const uploadedIds = await uploadFiles(selectedFiles);
      currentAttachments = [...currentAttachments, ...uploadedIds];
      setSelectedFiles([]);
      setValue("attachments", currentAttachments);
    }

    const payload = {
      ...data,
      attachments: currentAttachments
    };

    if (agent?.id) {
      await updateAgent({ id: agent.id, data: payload });
      router.push(`/agents/${agent.id}`);
    } else {
      const newAgent = await createAgent(payload);
      reset();
      if (newAgent?.id) {
        router.push(`/agents/${newAgent.id}`);
      }
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col gap-6 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            {agent ? "Edit Agent" : "Create Agent"}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <BasicSettingsSection errorCount={basicSettingsErrorCount} />
            <CallScriptSection errorCount={callScriptErrorCount} />
            <ServiceDescriptionSection errorCount={serviceDescriptionErrorCount} />
            <ReferenceDataSection
              selectedFiles={selectedFiles}
              onFilesChange={setSelectedFiles}
            />
            <ToolsSection />
          </div>
        </div>

        <div className="sticky bottom-0 -mx-6 -mb-6 border-t bg-background px-6 py-4">
          <div className="flex justify-end w-full">
            <Button type="submit" disabled={isSaving} className="w-[200px]">
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                agent ? "Update Agent" : "Create Agent"
              )}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
