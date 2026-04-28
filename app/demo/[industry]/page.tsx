import { notFound } from "next/navigation";
import LandingPage from "@/components/LandingPage";
import { presets, industryKeys, type IndustryKey } from "@/lib/presets";

export function generateStaticParams() {
  return industryKeys.map((industry) => ({ industry }));
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  if (!industryKeys.includes(industry as IndustryKey)) {
    notFound();
  }
  const preset = presets[industry as IndustryKey];
  return <LandingPage preset={preset} />;
}
