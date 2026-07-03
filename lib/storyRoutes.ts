import storyRoutes from "@/data/story-routes.json";
import season1 from "@/data/season-1.json";
import characters from "@/data/characters.json";
import canon from "@/data/canon.json";
import locations from "@/data/locations.json";
import mapZones from "@/data/map-zones.json";

export type StoryRouteTone = "wisteria" | "arden" | "depths" | "warm" | "green";

export interface StoryRouteStep {
  id: string;
  label: string;
  episodeId: string | null;
  summary: string;
  hudNote: string;
}

export interface StoryRoute {
  id: string;
  title: string;
  subtitle: string;
  tone: StoryRouteTone;
  status: string;
  summary: string;
  episodeIds: string[];
  characterIds: string[];
  canonIds: string[];
  locationIds: string[];
  mapZoneIds: string[];
  steps: StoryRouteStep[];
}

export function getStoryRoutes(): StoryRoute[] {
  return storyRoutes as StoryRoute[];
}

export function getStoryRouteById(id: string): StoryRoute | undefined {
  return getStoryRoutes().find((route) => route.id === id);
}

export function getStoryRouteEpisodes(route: StoryRoute) {
  return season1.episodes.filter((episode) => route.episodeIds.includes(episode.id));
}

export function getStoryRouteCharacters(route: StoryRoute) {
  return characters.filter((character) => route.characterIds.includes(character.id));
}

export function getStoryRouteCanon(route: StoryRoute) {
  return canon.filter((entry) => route.canonIds.includes(entry.id));
}

export function getStoryRouteLocations(route: StoryRoute) {
  return locations.filter((location) => route.locationIds.includes(location.id));
}

export function getStoryRouteMapZones(route: StoryRoute) {
  return mapZones.filter((zone) => route.mapZoneIds.includes(zone.id));
}

export function searchStoryRoutes(query: string): StoryRoute[] {
  const normalized = query.trim().toLowerCase();
  const routes = getStoryRoutes();
  if (!normalized) return routes;

  return routes.filter((route) => {
    const haystack = [
      route.title,
      route.subtitle,
      route.summary,
      route.tone,
      route.status,
      route.episodeIds.join(" "),
      route.characterIds.join(" "),
      route.canonIds.join(" "),
      route.locationIds.join(" "),
      route.mapZoneIds.join(" "),
      route.steps.map((step) => `${step.label} ${step.summary} ${step.hudNote}`).join(" ")
    ].join(" ").toLowerCase();
    return haystack.includes(normalized);
  });
}
