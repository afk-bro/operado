import { Suspense } from "react";
import { notFound } from "next/navigation";

import { BuildingDetail } from "@/features/buildings/components/building-detail";
import { sampleBuildings } from "@/features/buildings/lib/sample-buildings";

type BuildingPageProps = {
  params: Promise<{ buildingNumber: string }>;
};

export function generateStaticParams() {
  return sampleBuildings.map((building) => ({ buildingNumber: building.number }));
}

export default function BuildingPage({ params }: BuildingPageProps) {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">
          Loading building details…
        </div>
      }
    >
      <BuildingPageContent params={params} />
    </Suspense>
  );
}

async function BuildingPageContent({ params }: BuildingPageProps) {
  const { buildingNumber } = await params;
  const building = sampleBuildings.find(
    (item) => item.number.toLowerCase() === buildingNumber.toLowerCase(),
  );

  if (!building) notFound();

  return <BuildingDetail building={building} />;
}
