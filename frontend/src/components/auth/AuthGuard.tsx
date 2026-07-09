"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { auth } from "@/lib/auth";
export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    useEffect(() => {
        if (!auth.isAuthenticated()) {
            router.replace("/login");
        }
    }, []);
    return <>{children}</>;
}