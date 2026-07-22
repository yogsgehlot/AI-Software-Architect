"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key, User, Server, Cpu } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
                <p className="text-muted-foreground mt-1">Configure system variables, key indicators, and LLM preferences</p>
            </div>

            <div className="grid gap-6">
                {/* Profile Settings */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-md">
                            <User className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">User Profile</CardTitle>
                            <CardDescription>Your account credentials and authentication details</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-semibold text-muted-foreground block mb-1">Full Name</label>
                                <div className="text-sm font-medium border p-2.5 rounded bg-muted/30">Yogesh Gehlot</div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-muted-foreground block mb-1">Account Role</label>
                                <div className="text-sm font-medium border p-2.5 rounded bg-muted/30">System Architect</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* LLM Engine Config */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <div className="p-2 bg-purple-500/10 text-purple-500 rounded-md">
                            <Cpu className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">LLM Orchestration Engine</CardTitle>
                            <CardDescription>Model properties and active AI agents setup</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between border-b pb-2">
                                <span className="text-sm font-medium">Active Agent Model</span>
                                <Badge className="bg-indigo-500/10 text-indigo-600 border border-indigo-500/20 font-semibold">
                                    Llama 3.3 70B (NVIDIA Nim)
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between border-b pb-2">
                                <span className="text-sm font-medium">Graph Engine version</span>
                                <span className="text-sm text-muted-foreground">LangGraph v0.2.x</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Temperature</span>
                                <span className="text-sm text-muted-foreground">0.2 (deterministic outputs)</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Credentials */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-md">
                            <Key className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">API Secrets Indicators</CardTitle>
                            <CardDescription>Connection status of environment keys</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">NVIDIA NIM API Token</span>
                                <span className="text-xs text-muted-foreground">Used for generating designs and parsing requirements</span>
                            </div>
                            <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 font-semibold">
                                ACTIVE
                            </Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
