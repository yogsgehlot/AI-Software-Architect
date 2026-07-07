import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QuickActions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
                <Button className="w-full">+ Create Project</Button>
                <Button variant="outline" className="w-full">AI Conversation</Button>
                <Button variant="outline" className="w-full">Download Reports</Button>
            </CardContent>
        </Card>
    );
}