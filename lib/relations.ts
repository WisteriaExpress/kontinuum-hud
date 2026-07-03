import season1 from "@/data/season-1.json";
import characters from "@/data/characters.json";
import canon from "@/data/canon.json";
import gallery from "@/data/gallery.json";
import reports from "@/data/reports.json";
import locations from "@/data/locations.json";

export type RelationKind = "episode" | "character" | "canon" | "gallery" | "report" | "location";

export interface RelationNode {
  id: string;
  kind: RelationKind;
  title: string;
  subtitle: string;
  href: string;
  summary: string;
}

export interface RelationEdge {
  id: string;
  source: string;
  target: string;
  sourceKind: RelationKind;
  targetKind: RelationKind;
  label: string;
}

function nodeKey(kind: RelationKind, id: string) {
  return `${kind}:${id}`;
}

function asArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function getRelationNodes(): RelationNode[] {
  const episodes: RelationNode[] = season1.episodes.map((episode) => ({
    id: episode.id,
    kind: "episode",
    title: `Odcinek ${episode.number}: ${episode.title}`,
    subtitle: episode.knowledgeLayer,
    href: `/archive/${episode.id}`,
    summary: episode.summary,
  }));

  const characterNodes: RelationNode[] = characters.map((character) => ({
    id: character.id,
    kind: "character",
    title: character.name,
    subtitle: character.role,
    href: `/characters/${character.id}`,
    summary: character.shortDescription,
  }));

  const canonNodes: RelationNode[] = canon.map((entry) => ({
    id: entry.id,
    kind: "canon",
    title: entry.title,
    subtitle: entry.category,
    href: `/canon/${entry.id}`,
    summary: entry.summary,
  }));

  const galleryNodes: RelationNode[] = gallery.map((item) => ({
    id: item.id,
    kind: "gallery",
    title: item.title,
    subtitle: item.category,
    href: "/gallery",
    summary: item.description,
  }));

  const reportNodes: RelationNode[] = reports.map((report) => ({
    id: report.id,
    kind: "report",
    title: report.title,
    subtitle: `${report.type} / ${report.level}`,
    href: "/reports",
    summary: report.content?.summary ?? report.content?.classification ?? report.status,
  }));

  const locationNodes: RelationNode[] = locations.map((location) => ({
    id: location.id,
    kind: "location",
    title: location.name,
    subtitle: location.type,
    href: `/locations/${location.id}`,
    summary: location.summary,
  }));

  return [...episodes, ...characterNodes, ...canonNodes, ...galleryNodes, ...reportNodes, ...locationNodes];
}

export function getRelationEdges(): RelationEdge[] {
  const edges: RelationEdge[] = [];
  const add = (sourceKind: RelationKind, source: string, targetKind: RelationKind, target: string, label: string) => {
    if (!target) return;
    const id = `${sourceKind}:${source}->${targetKind}:${target}:${label}`;
    edges.push({ id, source, target, sourceKind, targetKind, label });
  };

  for (const episode of season1.episodes) {
    for (const id of asArray(episode.relatedCharacters)) add("episode", episode.id, "character", id, "występuje / dotyczy");
    for (const id of asArray(episode.relatedCanon)) add("episode", episode.id, "canon", id, "trop kanonu");
    for (const id of asArray(episode.relatedLocations)) add("episode", episode.id, "location", id, "lokacja");
    for (const id of asArray(episode.relatedGallery)) add("episode", episode.id, "gallery", id, "materiał wizualny");
  }

  for (const character of characters) {
    for (const id of asArray(character.relatedEpisodes)) add("character", character.id, "episode", id, "powiązany odcinek");
    for (const id of asArray(character.relatedCanon)) add("character", character.id, "canon", id, "powiązany kanon");
  }

  for (const entry of canon) {
    for (const id of asArray((entry as any).related)) {
      const targetKind: RelationKind = characters.some((character) => character.id === id) ? "character" : canon.some((canonEntry) => canonEntry.id === id) ? "canon" : locations.some((location) => location.id === id) ? "location" : "canon";
      add("canon", entry.id, targetKind, id, "powiązanie kanonu");
    }
  }

  for (const item of gallery) {
    for (const id of asArray((item as any).relatedCanon)) add("gallery", item.id, "canon", id, "opisuje kanon");
    for (const id of asArray((item as any).relatedCharacters)) add("gallery", item.id, "character", id, "przedstawia postać");
    for (const id of asArray((item as any).relatedLocations)) add("gallery", item.id, "location", id, "przedstawia lokację");
  }

  for (const report of reports) {
    for (const id of asArray((report as any).relatedEpisodes)) add("report", report.id, "episode", id, "raportuje odcinek");
    for (const id of asArray((report as any).relatedCanon)) add("report", report.id, "canon", id, "raportuje kanon");
    for (const id of asArray((report as any).relatedCharacters)) add("report", report.id, "character", id, "raportuje postać");
  }

  for (const location of locations) {
    for (const id of asArray(location.relatedCanon)) add("location", location.id, "canon", id, "lokacja kanonu");
    for (const id of asArray(location.relatedEpisodes)) add("location", location.id, "episode", id, "pojawia się w odcinku");
  }

  const seen = new Set<string>();
  return edges.filter((edge) => {
    const key = [edge.sourceKind, edge.source, edge.targetKind, edge.target, edge.label].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function getRelationGraph() {
  const nodes = getRelationNodes();
  const nodeKeys = new Set(nodes.map((node) => nodeKey(node.kind, node.id)));
  const edges = getRelationEdges().filter((edge) => nodeKeys.has(nodeKey(edge.sourceKind, edge.source)) && nodeKeys.has(nodeKey(edge.targetKind, edge.target)));
  return { nodes, edges };
}

export function getRelatedNodes(kind: RelationKind, id: string) {
  const { nodes, edges } = getRelationGraph();
  const byKey = new Map(nodes.map((node) => [nodeKey(node.kind, node.id), node]));
  const selectedKey = nodeKey(kind, id);
  return edges
    .filter((edge) => nodeKey(edge.sourceKind, edge.source) === selectedKey || nodeKey(edge.targetKind, edge.target) === selectedKey)
    .map((edge) => {
      const isOutgoing = nodeKey(edge.sourceKind, edge.source) === selectedKey;
      const related = byKey.get(isOutgoing ? nodeKey(edge.targetKind, edge.target) : nodeKey(edge.sourceKind, edge.source));
      return related ? { edge, node: related, direction: isOutgoing ? "outgoing" as const : "incoming" as const } : null;
    })
    .filter((item): item is { edge: RelationEdge; node: RelationNode; direction: "outgoing" | "incoming" } => Boolean(item));
}

export function getRelationStats() {
  const { nodes, edges } = getRelationGraph();
  const byKind = nodes.reduce<Record<string, number>>((acc, node) => {
    acc[node.kind] = (acc[node.kind] ?? 0) + 1;
    return acc;
  }, {});
  return { nodes: nodes.length, edges: edges.length, byKind };
}
