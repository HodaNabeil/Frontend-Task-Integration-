import { useQuery } from "@tanstack/react-query";
import { agentApi } from "../services/agentApi";

export function useAgent(id: string | null) {
    const { data: agent, isLoading, error } = useQuery({
        queryKey: ["agent", id],
        queryFn: () => agentApi.getAgentById(id!),
        enabled: !!id,
    });

    return { agent, isLoading, error };
}
