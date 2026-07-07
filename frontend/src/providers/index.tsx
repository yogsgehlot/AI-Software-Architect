"use client";

import { ThemeProvider } from "./theme-provider";
import { Toaster } from "sonner";

export default function Providers({ children, }: { children: React.ReactNode; }) {
    return (
        <ThemeProvider>
            {children}
            <Toaster richColors />
        </ThemeProvider>
    );
}