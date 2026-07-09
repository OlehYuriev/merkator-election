export function mercatorToLngLat(x: number, y: number): [number, number] {
  const lng = (x / 20037508.34) * 180;

  let lat = (y / 20037508.34) * 180;
  lat =
    (180 / Math.PI) *
    (2 * Math.atan(Math.exp((lat * Math.PI) / 180)) - Math.PI / 2);

  return [lng, lat];
}
