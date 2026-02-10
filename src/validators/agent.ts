import { z } from "zod";

export const agentSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
    callType: z.enum(["inbound", "outbound"]),
    language: z.string().min(1, "Language is required"),
    voice: z.string().optional(),
    prompt: z.string().min(1, "Prompt is required"),
    model: z.string().min(1, "Model is required"),
    latency: z.number().min(0.3, "Latency must be at least 0.3s").max(1.0, "Latency cannot exceed 1.0s"),
    speed: z.number().min(90, "Speed must be at least 90%").max(130, "Speed cannot exceed 130%"),
    callScript: z.string().min(1, "Call script is required"),
    serviceDescription: z.string().min(1, "Service description is required"),
    attachments: z.array(z.string()),
    tools: z.object({
        allowHangUp: z.boolean(),
        allowCallback: z.boolean(),
        liveTransfer: z.boolean(),
    }),
});

export const testCallSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    gender: z.enum(["male", "female"]),
    phoneNumber: z.string().min(1, "Phone number is required"),
});
