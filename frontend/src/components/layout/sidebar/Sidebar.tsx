"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";
import { cn } from "@/utils";
import Logo from "../logo/Logo";

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden w-64 border-r bg-background lg:flex lg:flex-col">
            <div className="border-b p-6">
                <Logo />
            </div>

            <nav className="flex-1 space-y-1 p-4">
                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                                pathname === item.href ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            {item.title}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}