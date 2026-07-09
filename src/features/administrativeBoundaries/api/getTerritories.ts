import type { AdministrativeTerritory } from "../types";

export async function getTerritories(): Promise<AdministrativeTerritory[]> {
  const response = await fetch("/data.json");

  if (!response.ok) {
    throw new Error("Failed to load territories");
  }

  return response.json();
}
