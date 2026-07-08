import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function DownloadsTab() {
    return (
        <div className="flex flex-wrap gap-4">
            <Button> <Download className="mr-2 h-4 w-4" /> Download ZIP </Button>
            <Button variant="outline">Download PDF</Button>
            <Button variant="outline">Download DOCX</Button>
            <Button variant="outline">Download Markdown</Button>
        </div>
    );
}