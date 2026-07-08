import { Card, CardContent, } from "@/components/ui/card";

export default function ServiceCards({ services, }: { services: any[]; }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services?.map((service) => (
                <Card key={service.name}>
                    <CardContent className="space-y-3 p-6">
                        <h3 className="font-semibold">{service.name}</h3>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}