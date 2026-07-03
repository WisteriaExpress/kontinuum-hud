import hudConfig from "@/data/hud-config.json";
import season1 from "@/data/season-1.json";
import season2Teaser from "@/data/season-2-teaser.json";
import characters from "@/data/characters.json";
import canon from "@/data/canon.json";
import gallery from "@/data/gallery.json";
import heroAssets from "@/data/hero-assets.json";
import reports from "@/data/reports.json";
import locations from "@/data/locations.json";
import visualLinks from "@/data/visual-links.json";
import storyRoutes from "@/data/story-routes.json";
import bugReporting from "@/data/bug-reporting.json";
import notesConfig from "@/data/notes-config.json";

export const getHudConfig = () => hudConfig;
export const getSeason1 = () => season1;
export const getSeason2Teaser = () => season2Teaser;
export const getCharacters = () => characters;
export const getCanonEntries = () => canon;
export const getGalleryItems = () => gallery;
export const getHeroAssets = () => heroAssets;
export const getReports = () => reports;
export const getLocations = () => locations;
export const getVisualLinks = () => visualLinks;
export const getStoryRoutes = () => storyRoutes;
export const getBugReportingConfig = () => bugReporting;
export const getNotesConfig = () => notesConfig;

export function getEpisodeById(id: string) {
  return season1.episodes.find((episode) => episode.id === id);
}

export function getCharacterById(id: string) {
  return characters.find((character) => character.id === id);
}

export function getCanonById(id: string) {
  return canon.find((entry) => entry.id === id);
}

export function getLocationById(id: string) {
  return locations.find((location) => location.id === id);
}

export function getVisualLink(entityType: string, entityId: string) {
  return visualLinks.find((link) => link.entityType === entityType && link.entityId === entityId);
}
