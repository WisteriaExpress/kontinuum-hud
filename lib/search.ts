import season1 from "@/data/season-1.json";
import characters from "@/data/characters.json";
import canon from "@/data/canon.json";
import gallery from "@/data/gallery.json";
import reports from "@/data/reports.json";
import locations from "@/data/locations.json";
import mapZones from "@/data/map-zones.json";
import storyRoutes from "@/data/story-routes.json";
import operationalProtocol from "@/data/operational-protocol.json";

export type SearchKind = "episode" | "character" | "canon" | "gallery" | "report" | "location" | "map-zone" | "story-route" | "protocol";

export interface SearchItem {
  id: string;
  kind: SearchKind;
  title: string;
  subtitle: string;
  body: string;
  href: string;
  tags: string[];
}

function asText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.map(asText).join(" ");
  if (typeof value === "object") return Object.values(value as Record<string, unknown>).map(asText).join(" ");
  return String(value);
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function getSearchIndex(): SearchItem[] {
  const episodeItems: SearchItem[] = season1.episodes.map((episode) => ({
    id: episode.id,
    kind: "episode",
    title: `Odcinek ${episode.number}: ${episode.title}`,
    subtitle: episode.knowledgeLayer,
    body: [episode.summary, episode.mysteryTrace, asText(episode.sections)].join(" "),
    href: `/archive/${episode.id}`,
    tags: ["sezon 1", "odcinek", episode.status, episode.knowledgeLayer],
  }));

  const characterItems: SearchItem[] = characters.map((character) => ({
    id: character.id,
    kind: "character",
    title: character.name,
    subtitle: character.role,
    body: [character.shortDescription, asText(character.canonRules), asText(character.quotes), asText(character.hudStatus)].join(" "),
    href: `/characters/${character.id}`,
    tags: ["postać", character.type, character.canonStatus],
  }));

  const canonItems: SearchItem[] = canon.map((entry) => ({
    id: entry.id,
    kind: "canon",
    title: entry.title,
    subtitle: entry.summary,
    body: [entry.description, asText(entry.rules), asText((entry as any).related)].join(" "),
    href: `/canon/${entry.id}`,
    tags: ["kanon", entry.category, entry.canonStatus],
  }));

  const galleryItems: SearchItem[] = gallery.map((item) => ({
    id: item.id,
    kind: "gallery",
    title: item.title,
    subtitle: item.category,
    body: [item.description, item.canonNote, asText((item as any).relatedCanon), asText((item as any).relatedCharacters), asText((item as any).relatedLocations)].join(" "),
    href: "/gallery",
    tags: ["galeria", item.category, item.canonStatus],
  }));


  const locationItems: SearchItem[] = locations.map((location) => ({
    id: location.id,
    kind: "location",
    title: location.name,
    subtitle: location.type,
    body: [location.summary, location.description, asText(location.relatedCanon), asText(location.relatedEpisodes)].join(" "),
    href: `/locations/${location.id}`,
    tags: ["lokacja", location.type, location.canonStatus],
  }));

  const mapZoneItems: SearchItem[] = mapZones.map((zone) => ({
    id: zone.id,
    kind: "map-zone",
    title: zone.name,
    subtitle: zone.subtitle,
    body: [zone.description, asText(zone.locationIds), asText(zone.canonIds), asText(zone.connections)].join(" "),
    href: "/map",
    tags: ["mapa", "atlas", "strefa", zone.tone],
  }));

  const storyRouteItems: SearchItem[] = storyRoutes.map((route) => ({
    id: route.id,
    kind: "story-route",
    title: route.title,
    subtitle: route.subtitle,
    body: [route.summary, route.tone, route.status, asText(route.episodeIds), asText(route.characterIds), asText(route.canonIds), asText(route.locationIds), asText(route.mapZoneIds), asText(route.steps)].join(" "),
    href: "/routes",
    tags: ["trasa", "ścieżka", "fabularna", route.tone, route.status],
  }));

  const reportItems: SearchItem[] = reports.map((report) => ({
    id: report.id,
    kind: "report",
    title: report.title,
    subtitle: `${report.type} / ${report.level}`,
    body: [report.status, asText(report.content), asText((report as any).relatedCanon), asText((report as any).relatedCharacters), asText((report as any).relatedEpisodes)].join(" "),
    href: "/reports",
    tags: ["raport", report.type, report.level, report.status],
  }));

  const protocolItems: SearchItem[] = [{
    id: operationalProtocol.id,
    kind: "protocol",
    title: operationalProtocol.title,
    subtitle: `${operationalProtocol.version} / ${operationalProtocol.status}`,
    body: [
      operationalProtocol.coreSentence,
      operationalProtocol.operationalRelation,
      asText(operationalProtocol.roles),
      asText(operationalProtocol.modes),
      asText(operationalProtocol.commands),
      asText(operationalProtocol.workflow),
      asText(operationalProtocol.continuumRules),
      asText(operationalProtocol.activePriorities),
      asText(operationalProtocol.safetyAndQualityRules),
      asText(operationalProtocol.monikaTone)
    ].join(" "),
    href: "/protocol",
    tags: ["protokół", "hud", "monika", "tryby", "komendy", "savepoint", "audyt"],
  }];

  return [...episodeItems, ...characterItems, ...canonItems, ...locationItems, ...mapZoneItems, ...storyRouteItems, ...galleryItems, ...reportItems, ...protocolItems];
}

export function searchHud(query: string, kind: SearchKind | "all" = "all"): SearchItem[] {
  const normalizedQuery = normalize(query.trim());
  const index = getSearchIndex().filter((item) => kind === "all" || item.kind === kind);

  if (!normalizedQuery) return index.slice(0, 12);

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);

  return index
    .map((item) => {
      const title = normalize(item.title);
      const subtitle = normalize(item.subtitle);
      const body = normalize(item.body);
      const tags = normalize(item.tags.join(" "));
      const haystack = `${title} ${subtitle} ${body} ${tags}`;
      const matchesAllTerms = terms.every((term) => haystack.includes(term));
      if (!matchesAllTerms) return null;

      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 5;
        if (subtitle.includes(term)) score += 3;
        if (tags.includes(term)) score += 2;
        if (body.includes(term)) score += 1;
      }

      return { item, score };
    })
    .filter((result): result is { item: SearchItem; score: number } => Boolean(result))
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "pl"))
    .map((result) => result.item);
}
