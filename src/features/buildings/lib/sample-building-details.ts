import sampleDetails from "@/features/buildings/lib/sample-building-details.json";
import type { Building, BuildingDetails } from "@/features/buildings/types/building";

const detailsByBuildingNumber = sampleDetails as Record<string, BuildingDetails>;

export function getSampleBuildingDetails(building: Building): BuildingDetails {
  const details = detailsByBuildingNumber[building.number];

  if (!details) {
    throw new Error(`Missing sample details for building ${building.number}.`);
  }

  return details;
}
