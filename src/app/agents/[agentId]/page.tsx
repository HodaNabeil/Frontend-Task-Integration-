"use client";

import { useParams } from "next/navigation";
import { Loader2, User } from "lucide-react";
import { useAgent } from "@/features/agents/hooks/useAgent";
import { TestCall } from "@/features/agents/components/test-call";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AgentPage() {
    const params = useParams();
    const agentId = params.agentId as string;
    const { agent, isLoading, error } = useAgent(agentId);

    if (isLoading) {
        return (
            <div className="flex h-[400px] w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error || !agent) {
        return (
            <div className="flex h-[400px] w-full flex-col items-center justify-center gap-4">
                <p className="text-lg text-destructive">
                    {error ? "Failed to load agent. Please try again later." : "Agent not found"}
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-1 flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <User className="h-8 w-8 text-primary" />
                    <h1 className="text-3xl font-bold">{agent.name}</h1>
                    <Badge variant="outline" className="ml-2 uppercase text-xs">
                        ID: {agent.id}
                    </Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Agent Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Description</p>
                                    <p className="text-base">{agent.description || "No description provided"}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Language</p>
                                    <p className="text-base capitalize">{agent.language || "Not specified"}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Voice</p>
                                    <p className="text-base capitalize">{agent.voice || "Not specified"}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Model</p>
                                    <p className="text-base uppercase">{agent.model || "Not specified"}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {agent.callScript && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Call Script</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-wrap">{agent.callScript}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>

                <div className="lg:col-span-1">
                    <TestCall agentId={agent.id.toString()} />
                </div>
            </div>
        </div>
    );
}
