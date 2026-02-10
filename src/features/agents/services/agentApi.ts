import axios from "axios";
import api from "@/lib/axios";
import {
  Agent,
  CreateAgentPayload,
  Language,
  Voice,
  Prompt,
  Model,
  UploadUrlResponse,
  UploadFileResponse,
  RegisterAttachmentPayload,
  Attachment,
  TestCallPayload,
  TestCallResponse
} from "@/types/agent";

export const agentApi = {
  async getLanguages(): Promise<Language[]> {
    const response = await api.get("/languages");
    return response.data;
  },

  async getVoices(): Promise<Voice[]> {
    const response = await api.get("/voices");
    return response.data;
  },

  async getPrompts(): Promise<Prompt[]> {
    const response = await api.get("/prompts");
    return response.data;
  },

  async getModels(): Promise<Model[]> {
    const response = await api.get("/models");
    return response.data;
  },

  async getAllAgents(): Promise<Agent[]> {
    const response = await api.get("/agents");
    return response.data;
  },

  async getAgentById(id: string): Promise<Agent> {
    const response = await api.get(`/agents/${id}`);
    return response.data;
  },

  async createAgent(data: CreateAgentPayload): Promise<Agent> {
    const res = await api.post<Agent>("/agents", data);
    return res.data;
  },

  async updateAgent(id: string, agent: Partial<Agent>): Promise<Agent> {
    const response = await api.patch(`/agents/${id}`, agent);
    return response.data;
  },

  async deleteAgent(id: string): Promise<Agent> {
    const response = await api.delete(`/agents/${id}`);
    return response.data;
  },

  async getUploadUrl(): Promise<UploadUrlResponse> {
    const response = await api.post("/attachments/upload-url");
    return response.data;
  },

  async uploadFileToSignedUrl(signedUrl: string, file: File): Promise<void> {
    await axios.put(signedUrl, file, {
      headers: {
        "Content-Type": "application/octet-stream",
      },
    });
  },

  async registerAttachment(data: RegisterAttachmentPayload): Promise<Attachment> {
    const response = await api.post<Attachment>("/attachments", data);
    return response.data;
  },

  async startTestCall(agentId: string, data: TestCallPayload): Promise<TestCallResponse> {
    const response = await api.post<TestCallResponse>(`/agents/${agentId}/test-call`, data);
    return response.data;
  },
};
