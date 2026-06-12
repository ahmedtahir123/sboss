import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHero } from "@/components/PageHero";
import { WMITabs, type WMITabId } from "@/components/wmi/WMITabs";
import { WMIExecutiveSummary } from "@/components/wmi/WMIExecutiveSummary";
import { WMIAssetDirectory } from "@/components/wmi/WMIAssetDirectory";
import { WMIClickOpsHub } from "@/components/wmi/WMIClickOpsHub";

const WMI = () => {
  const [active, setActive] = useState<WMITabId>("summary");

  return (
    <DashboardLayout>
      <div id="wmi-container" className="space-y-6 animate-fade-in-up">
        <PageHero
          eyebrow="Government of Sindh · Wider Markets Initiative"
          title="WMI"
          highlight="Analytics"
          description="A consolidated, real-time view of cataloged assets, pipeline progress, and investor engagement under the CLICK reform program."
        />

        <WMITabs active={active} onChange={setActive} />

        <main>
          {active === "summary" && <WMIExecutiveSummary />}
          {active === "assets" && <WMIAssetDirectory />}
          {active === "ops" && <WMIClickOpsHub />}
        </main>
      </div>
    </DashboardLayout>
  );
};

export default WMI;
