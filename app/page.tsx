import fs from "node:fs";
import path from "node:path";
import { Hero } from "@/components/hero/Hero";
import { SelectedWorks } from "@/components/work/SelectedWorks";
import { CapabilitiesSpec } from "@/components/sections/CapabilitiesSpec";
import { LabAndDispatch } from "@/components/sections/LabAndDispatch";
import { CommissionFooter } from "@/components/sections/CommissionFooter";

export default function HomePage() {
  const heroDir = path.join(process.cwd(), "public", "hero");
  const aistudioDir = path.join(process.cwd(), "public", "assets", "aistudio");

  const opticalSrc = fs.existsSync(path.join(heroDir, "optical.jpg"))
    ? "/hero/optical.jpg"
    : fs.existsSync(path.join(aistudioDir, "optical_19fc1e71.jpg"))
      ? "/assets/aistudio/optical_19fc1e71.jpg"
      : undefined;

  const radarSrc = fs.existsSync(path.join(heroDir, "radar.jpg"))
    ? "/hero/radar.jpg"
    : fs.existsSync(path.join(aistudioDir, "radar_b49e9e64.jpg"))
      ? "/assets/aistudio/radar_b49e9e64.jpg"
      : undefined;

  return (
    <>
      <Hero
        hasOpticalImage={Boolean(opticalSrc)}
        hasRadarImage={Boolean(radarSrc)}
        opticalSrc={opticalSrc}
        radarSrc={radarSrc}
      />
      <SelectedWorks />
      <CapabilitiesSpec />
      <LabAndDispatch />
      <CommissionFooter />
    </>
  );
}
