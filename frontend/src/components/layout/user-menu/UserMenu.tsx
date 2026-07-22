"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { auth } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function UserMenu() {
    const router = useRouter();

    const handleLogout = () => {
        auth.logout();
        toast.success("Logged out successfully");
        router.push("/login");
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="focus:outline-none">
                <Avatar className="cursor-pointer hover:opacity-80 transition-opacity">
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">YG</AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem className="cursor-pointer" onClick={() => router.push("/profile")}>
                    Profile
                </DropdownMenuItem>

                <DropdownMenuItem className="cursor-pointer" onClick={() => router.push("/settings")}>
                    Settings
                </DropdownMenuItem>

                <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10" onClick={handleLogout}>
                    Logout
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}