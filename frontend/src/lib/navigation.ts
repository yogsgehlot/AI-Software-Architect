import { LayoutDashboard, FolderKanban, Sparkles, MessageSquare, ClipboardList, Settings, } from "lucide-react";

export const navigation = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Projects",
        href: "/projects",
        icon: FolderKanban,
    },
    {
        title: "AI Generation",
        href: "/generate",
        icon: Sparkles,
    },
    {
        title: "Conversations",
        href: "/conversations",
        icon: MessageSquare,
    },
    {
        title: "Jobs",
        href: "/jobs",
        icon: ClipboardList,
    },
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
    },
];