"use client";

import { Button } from "@/components/ui/button";
const prompts = [
    "Netflix Streaming Platform",
    "Food Delivery System",
    "Hospital Management",
    "CRM Platform",
    "Banking System",
    "E-Commerce Marketplace"
];

export default function PromptExamples() {
    return (
        <div>
            <p className="mb-3 font-medium">Example Projects</p>
            <div className="flex flex-wrap gap-2">
                {
                    prompts.map((item) => (
                        <Button key={item} variant="outline" >{item}</Button>
                    ))
                }
            </div>
        </div>
    );
}