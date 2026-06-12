import { DashboardLayout } from "@/components/DashboardLayout";
import { PlatformOverview } from "@/components/PlatformOverview";
import { EstablishmentProvider } from "@/hooks/useEstablishments";
import { SindhFilterBar } from "@/components/public/SindhFilterBar";
import { SindhHeatMap } from "@/components/public/SindhHeatMap";
import { TrendingSectors } from "@/components/public/TrendingSectors";
import { LicenseTreeMap } from "@/components/public/LicenseTreeMap";
import { HeroKPIs } from "@/components/public/HeroKPIs";
import { CategoryGroups } from "@/components/public/CategoryGroups";
import { PageHero } from "@/components/PageHero";
import { AccessGate } from "@/components/public/AccessGate";

function IndexInner() {
  return (
    <DashboardLayout>
      <AccessGate>
      <div id="mi-container" className="space-y-6 animate-fade-in-up">
        {/* Main banner first, then platform overview, then global filter */}
        <PageHero
          eyebrow="Sindh · CLICK Program"
          title="CLICK"
          highlight="Sindh Business Operating System"
          description="Market Intelligence — Public View · Real-time province-wide economic and establishment signals."
        />

        <PlatformOverview narrative="The CLICK Market Intelligence portal provides transparency into Sindh's economic and establishment landscape. Aggregating Geo-Economic Observatory data with Census 2023 district tables, this dashboard enables investors, policymakers, and civil society to assess provincial business density, public-service distribution, and regional growth momentum in real time." />

        {/* Global filter bar — positioned after Platform Overview per spec */}
        <SindhFilterBar />

        {/* Hero KPI Row */}
        <HeroKPIs />

        {/* Two-column middle: Heatmap | Sector Intelligence */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SindhHeatMap />
          </div>
          <div className="lg:col-span-5">
            <CategoryGroups />
          </div>
        </div>

        {/* Bottom: Sectoral trends */}
        <div className="grid gap-6 lg:grid-cols-2 items-stretch">
          <div className="h-full"><TrendingSectors /></div>
          <div className="h-full"><LicenseTreeMap /></div>
        </div>
      </div>
      </AccessGate>
    </DashboardLayout>
  );
}

const Index = () => (
  <EstablishmentProvider>
    <IndexInner />
  </EstablishmentProvider>
);

export default Index;
