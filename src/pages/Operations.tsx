import { DashboardLayout } from "@/components/DashboardLayout";
import { PlatformOverview } from "@/components/PlatformOverview";
import { PageHero } from "@/components/PageHero";
import { HubKPIs } from "@/components/operations/HubKPIs";
import { TrafficDetail } from "@/components/operations/TrafficDetail";
import { UserMix } from "@/components/operations/UserMix";
import { InteractionTrends } from "@/components/operations/InteractionTrends";
import { FilteredGeographies } from "@/components/operations/FilteredGeographies";

const Operations = () => {
  return (
    <DashboardLayout>
      <div id="ops-container" className="space-y-6 animate-fade-in-up">
        <PageHero
          eyebrow="Government of Sindh · CLICK Program"
          title="Operational"
          highlight="Hub"
          description="Platform telemetry — visitor flow, audience composition, and engagement signals across the CLICK dashboard."
        />

        <PlatformOverview narrative="The Operational Hub monitors platform health and audience engagement in real time. Traffic, interaction depth, and PDF report exports are tracked alongside live data-source heartbeats from SBOSS and the Census 2023 register, ensuring stakeholders always view the freshest provincial signals." />

        {/* Row 1 — Hero KPIs */}
        <HubKPIs />

        {/* Row 2 — Traffic + User Mix (60/40) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <TrafficDetail />
          </div>
          <div className="lg:col-span-2">
            <UserMix />
          </div>
        </div>

        {/* Row 3 — Interaction Trends + Geographies (60/40) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <InteractionTrends />
          </div>
          <div className="lg:col-span-2">
            <FilteredGeographies />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Operations;
