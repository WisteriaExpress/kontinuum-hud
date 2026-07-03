import mapZones from "@/data/map-zones.json";
import locations from "@/data/locations.json";
import canon from "@/data/canon.json";

export type MapZoneTone = "warm" | "wisteria" | "green" | "violet" | "arden" | "amber" | "depths";

export interface MapZone {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  tone: MapZoneTone;
  locationIds: string[];
  canonIds: string[];
  connections: string[];
}

export function getMapZones(): MapZone[] {
  return mapZones as MapZone[];
}

export function getMapZoneById(id: string): MapZone | undefined {
  return getMapZones().find((zone) => zone.id === id);
}

export function getZoneLocations(zone: MapZone) {
  return locations.filter((location) => zone.locationIds.includes(location.id));
}

export function getZoneCanon(zone: MapZone) {
  return canon.filter((entry) => zone.canonIds.includes(entry.id));
}

export function getMapConnections() {
  const zones = getMapZones();
  const seen = new Set<string>();
  const connections: Array<{ from: string; to: string }> = [];

  for (const zone of zones) {
    for (const target of zone.connections) {
      const key = [zone.id, target].sort().join("::");
      if (!seen.has(key)) {
        seen.add(key);
        connections.push({ from: zone.id, to: target });
      }
    }
  }

  return connections;
}

export function searchMapZones(query: string): MapZone[] {
  const normalized = query.trim().toLowerCase();
  const zones = getMapZones();
  if (!normalized) return zones;

  return zones.filter((zone) => {
    const zoneLocations = getZoneLocations(zone).map((location) => `${location.name} ${location.summary}`).join(" ");
    const zoneCanon = getZoneCanon(zone).map((entry) => `${entry.title} ${entry.summary}`).join(" ");
    const haystack = `${zone.name} ${zone.subtitle} ${zone.description} ${zone.tone} ${zoneLocations} ${zoneCanon}`.toLowerCase();
    return haystack.includes(normalized);
  });
}
