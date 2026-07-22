"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getProfile } from "@/services/auth.service";
import { User, Mail, ShieldAlert, BadgeCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface UserProfile {
    id: number;
    full_name: string;
    email: string;
    is_admin: boolean;
    is_verified: boolean;
}

export default function ProfilePage() {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProfile()
            .then((data) => {
                if (data && data.user) {
                    setProfile(data.user);
                }
            })
            .catch((err) => {
                console.error("Failed to load profile:", err);
                toast.error("Could not load user profile details.");
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="flex h-[50vh] items-center justify-center text-muted-foreground text-sm">
                Profile details not found.
            </div>
        );
    }

    // Initials fallback
    const initials = profile.full_name
        ? profile.full_name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
        : "US";

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
                <p className="text-muted-foreground mt-1">Manage your account credentials and system privileges</p>
            </div>

            <Card className="shadow-sm border border-secondary/60">
                <CardHeader className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b">
                    <div className="w-16 h-16 rounded-full bg-indigo-600/10 text-indigo-600 flex items-center justify-center text-xl font-bold border border-indigo-500/20 shrink-0">
                        {initials}
                    </div>
                    <div className="text-center sm:text-left space-y-1">
                        <CardTitle className="text-2xl font-bold">{profile.full_name}</CardTitle>
                        <CardDescription>{profile.email}</CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="pt-6 space-y-5">
                    {/* User ID */}
                    <div className="flex items-center justify-between py-2 border-b">
                        <span className="text-sm font-semibold text-muted-foreground">User Identification ID</span>
                        <span className="text-sm font-mono text-zinc-400">#{profile.id}</span>
                    </div>

                    {/* Email */}
                    <div className="flex items-center justify-between py-2 border-b">
                        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                            <Mail className="h-4 w-4 text-zinc-400" />
                            <span>Registered Email</span>
                        </div>
                        <span className="text-sm text-foreground/80">{profile.email}</span>
                    </div>

                    {/* Account Status */}
                    <div className="flex items-center justify-between py-2 border-b">
                        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                            <BadgeCheck className="h-4 w-4 text-emerald-500" />
                            <span>Account Verification</span>
                        </div>
                        <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/15 border-emerald-500/20 font-semibold">
                            {profile.is_verified ? "VERIFIED" : "PENDING"}
                        </Badge>
                    </div>

                    {/* Security Privileges */}
                    <div className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                            <ShieldAlert className="h-4 w-4 text-indigo-500" />
                            <span>Administrative Access</span>
                        </div>
                        <Badge variant="outline" className={profile.is_admin ? "bg-indigo-500/10 text-indigo-600 border-indigo-500/20 font-semibold" : "bg-zinc-500/5 text-zinc-500 border-zinc-500/20 font-medium"}>
                            {profile.is_admin ? "ADMINISTRATOR" : "STANDARD MEMBER"}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
