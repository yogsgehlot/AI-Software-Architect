import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function QuickActions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
                <Link href="/generate" className="block w-full">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium">
                        + Create Project
                    </Button>
                </Link>
                <Link href="/projects" className="block w-full">
                    <Button variant="outline" className="w-full hover:bg-secondary/40">
                        AI Conversation
                    </Button>
                </Link>
                <Link href="/projects" className="block w-full">
                    <Button variant="outline" className="w-full hover:bg-secondary/40">
                        Download Reports
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
}