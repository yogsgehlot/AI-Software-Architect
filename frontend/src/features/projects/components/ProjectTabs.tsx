"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger, } from "@/components/ui/tabs";
import OverviewTab from "./OverviewTab";
import ArchitectureTab from "./ArchitectureTab";
import DatabaseTab from "./DatabaseTab";
import APITab from "./APITab";
import RoadmapTab from "./RoadmapTab";
import EngineeringTab from "./EngineeringTab";
import ReportTab from "./ReportTab";
import DownloadsTab from "./DownloadsTab";

export default function ProjectTabs({ project, }: { project: any; }) {
    return (
        <Tabs defaultValue="overview" className="mt-8">
            <TabsList className="flex flex-wrap">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="architecture">Architecture</TabsTrigger>
                <TabsTrigger value="database">Database</TabsTrigger>
                <TabsTrigger value="api">API</TabsTrigger>
                <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
                <TabsTrigger value="engineering">Engineering</TabsTrigger>
                <TabsTrigger value="report">Report</TabsTrigger>
                <TabsTrigger value="downloads">Downloads</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
                <OverviewTab project={project} />
            </TabsContent>

            <TabsContent value="architecture">
                <ArchitectureTab project={project} />
            </TabsContent>

            <TabsContent value="database">
                <DatabaseTab project={project} />
            </TabsContent>

            <TabsContent value="api">
                <APITab project={project} />
            </TabsContent>

            <TabsContent value="roadmap">
                <RoadmapTab project={project} />
            </TabsContent>

            <TabsContent value="engineering">
                <EngineeringTab project={project} />
            </TabsContent>

            <TabsContent value="report">
                <ReportTab project={project} />
            </TabsContent>

            <TabsContent value="downloads">
                <DownloadsTab project={project} />
            </TabsContent>

        </Tabs>
    );
}