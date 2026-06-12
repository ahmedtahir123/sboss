import { DashboardLayout } from "@/components/DashboardLayout";
import { useState } from "react";
import { SectionTabs, type SectionId } from "@/components/ioc/SectionTabs";
import { ExecutiveOversight } from "@/components/ioc/ExecutiveOversight";
import { ConversionFunnel } from "@/components/ioc/ConversionFunnel";
import { PageHero } from "@/components/PageHero";


const IOC = () => {
  const [active, setActive] = useState<SectionId>("oversight");

  return (
    <DashboardLayout>
      <div id="ioc-container" className="space-y-6 animate-fade-in-up">
        <PageHero
          eyebrow="Government of Sindh · Investment Department"
          title="Investment Opportunity"
          highlight="Connector"
          description="Marketplace performance, conversion funnel, and administrative oversight for the CLICK Karachi investment program."
        />

        <SectionTabs active={active} onChange={setActive} />

        <main>
          {active === "oversight" && <ExecutiveOversight />}
          {active === "funnel" && <ConversionFunnel />}
        </main>
      </div>
    </DashboardLayout>
  );
};

export default IOC;
