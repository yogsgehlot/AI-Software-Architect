"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface Props {
    title: string;
    onClick: () => void;
}

export default function DownloadButton({ title, onClick, }: Props) {
    return (
        <Button onClick={onClick} className="w-full" >
            <Download className="mr-2 h-4 w-4" />
            {title}
        </Button>
    );
}