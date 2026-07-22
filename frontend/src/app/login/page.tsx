"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "@/services/auth.service";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Mail, Loader2, Sparkles } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const data = await login(email, password);
            if (data.access_token) {
                auth.login(data.access_token, data.refresh_token || "");
                router.replace("/dashboard");
                router.refresh();
            } else {
                setError("Failed to retrieve access credentials.");
            }
        } catch (err: any) {
            setError(err.response?.data?.error?.message || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-4">
            <Card className="w-full max-w-md border-slate-800 bg-slate-900/50 backdrop-blur-md shadow-2xl text-slate-100">
                <CardHeader className="space-y-1.5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                        <Sparkles className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight text-white mt-2">Welcome Back</CardTitle>
                    <CardDescription className="text-slate-400 text-sm">
                        Enter your credentials to access the Architect Workspace
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        {error && (
                            <div className="border border-red-500/50 bg-red-500/10 text-red-200 p-3 rounded-md text-sm">
                                {error}
                            </div>
                        )}
                        <div className="space-y-1.5 flex flex-col">
                            <label htmlFor="email" className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-500" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="architect@domain.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="pl-10 border-slate-800 bg-slate-950/40 text-slate-100 focus-visible:ring-indigo-500"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5 flex flex-col">
                            <label htmlFor="password" className="text-slate-300 text-xs font-semibold uppercase tracking-wider mb-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-500" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="pl-10 border-slate-800 bg-slate-950/40 text-slate-100 focus-visible:ring-indigo-500"
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors">
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing In...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                        <div className="text-center text-xs text-slate-400">
                            Don&apos;t have an account?{" "}
                            <Link href="/register" className="font-semibold text-indigo-400 hover:underline hover:text-indigo-300">
                                Register here
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}