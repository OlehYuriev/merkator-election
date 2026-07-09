export function getBoundaryIds(territoryId: number) {
  return {
    sourceId: `oblast-boundary${territoryId}`,
    fillLayerId: `oblast-boundary-fill${territoryId}`,
    lineLayerId: `oblast-boundary-line${territoryId}`,
  };
}
