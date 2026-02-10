import { z } from "zod";
import { agentSchema, testCallSchema } from "@/validators/agent";

export type AgentFormData = z.infer<typeof agentSchema>;

export interface AgentTools {
    allowHangUp: boolean;
    allowCallback: boolean;
    liveTransfer: boolean;
}

export interface Language {
    id: string;
    name: string;
    code: string;
}

export interface Voice {
    id: string;
    name: string;
    tag: string;
    language: string;
}

export interface Prompt {
    id: string;
    name: string;
    description: string;
}

export interface Model {
    id: string;
    name: string;
    description: string;
}

export interface CreateAgentPayload {
    name: string;
    description: string;
    callType: "inbound" | "outbound";
    language: string;
    voice?: string;
    prompt: string;
    model: string;
    latency: number;
    speed: number;
    callScript: string;
    serviceDescription: string;
    attachments: string[];
    tools: AgentTools;
}

export interface Agent extends CreateAgentPayload {
    id: string;
    createdAt: string;
    updatedAt: string;
}

export interface UploadUrlResponse {
    key: string;
    signedUrl: string;
    expiresIn: number;
}

export interface UploadFileResponse {
    success: boolean;
    key: string;
    message: string;
}

export interface RegisterAttachmentPayload {
    key: string;
    fileName: string;
    fileSize: number;
    mimeType: string;
}

export interface Attachment extends RegisterAttachmentPayload {
    id: string;
}

export type TestCallData = z.infer<typeof testCallSchema>;

export type TestCallPayload = TestCallData;

export interface TestCallResponse {
    success: boolean;
    callId: string;
    agentId: string;
    status: string;
}

