"use client";

import { ReactNode } from "react";
import Sidebar from "./sidebar/Sidebar";
import Navbar from "./navbar/Navbar";

export default function AppShell({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex h-screen bg-background">
            <Sidebar />

            <div className="flex flex-1 flex-col overflow-hidden">
                <Navbar />

                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}