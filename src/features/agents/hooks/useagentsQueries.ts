import { useQuery } from "@tanstack/react-query";
import { agentApi } from "../services/agentApi";

export function useLanguages() {
    return useQuery({
        queryKey: ["languages"],
        queryFn: () => agentApi.getLanguages(),
    });
}

export function useVoices() {
    return useQuery({
        queryKey: ["voices"],
        queryFn: () => agentApi.getVoices(),
    });
}

export function usePrompts() {
    return useQuery({
        queryKey: ["prompts"],
        queryFn: () => agentApi.getPrompts(),
    });
}

export function useModels() {
    return useQuery({
        queryKey: ["models"],
        queryFn: () => agentApi.getModels(),
    });
}


