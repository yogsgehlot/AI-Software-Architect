"use client";

import { ThemeProvider } from "next-themes";
import QueryProvider from "./query-provider";
import { Toaster } from "sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <QueryProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                {children}
                <Toaster richColors />
            </ThemeProvider>
        </QueryProvider>
    )
}