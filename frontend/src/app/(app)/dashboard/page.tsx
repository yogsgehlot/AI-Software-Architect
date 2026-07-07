import DashboardHeader from "@/features/dashboard/components/DashboardHeader";
import StatsGrid from "@/features/dashboard/components/StatsGrid";
import RecentProjects from "@/features/dashboard/components/RecentProjects";
import QuickActions from "@/features/dashboard/components/QuickActions";

export default function DashboardPage() {
    return (
        <div className="space-y-8">

            <DashboardHeader />

            <StatsGrid />

            <div className="grid gap-6 lg:grid-cols-3">

                <div className="lg:col-span-2">
                    <RecentProjects />
                </div>

                <QuickActions />

            </div>

        </div>
    );
}