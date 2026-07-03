import { getRelationGraph, getRelatedNodes, type RelationKind, type RelationNode } from "@/lib/relations";

export interface GraphNode extends RelationNode {
  key: string;
  x: number;
  y: number;
  degree: number;
  group: number;
}

export interface GraphEdge {
  id: string;
  sourceKey: string;
  targetKey: string;
  label: string;
}

const kindGroup: Record<RelationKind, number> = {
  episode: 0,
  character: 1,
  canon: 2,
  report: 3,
  gallery: 4,
  location: 5,
};

const kindRadius: Record<RelationKind, number> = {
  episode: 245,
  character: 175,
  canon: 95,
  report: 290,
  gallery: 325,
  location: 225,
};

function key(kind: RelationKind, id: string) {
  return `${kind}:${id}`;
}

function preferredAngle(node: RelationNode, index: number, total: number) {
  const featured: Record<string, number> = {
    "canon:ardeni": -90,
    "canon:stary-system": -35,
    "canon:glebiny": 30,
    "character:brine": 70,
    "canon:oddech-brzegu": 130,
    "episode:s1e12": 165,
    "episode:s1e01": 210,
    "character:monika": 250,
    "character:hud": 292,
  };
  const featuredAngle = featured[key(node.kind, node.id)];
  if (featuredAngle !== undefined) return featuredAngle;
  return (index / Math.max(total, 1)) * 360 - 90;
}

export function getVisualGraph(selectedKey?: string) {
  const relationGraph = getRelationGraph();
  const degreeMap = new Map<string, number>();

  for (const edge of relationGraph.edges) {
    const source = key(edge.sourceKind, edge.source);
    const target = key(edge.targetKind, edge.target);
    degreeMap.set(source, (degreeMap.get(source) ?? 0) + 1);
    degreeMap.set(target, (degreeMap.get(target) ?? 0) + 1);
  }

  const nodes: GraphNode[] = relationGraph.nodes.map((node, index) => {
    const nodeKey = key(node.kind, node.id);
    const angle = preferredAngle(node, index, relationGraph.nodes.length) * (Math.PI / 180);
    const radius = kindRadius[node.kind] + ((degreeMap.get(nodeKey) ?? 0) % 4) * 10;
    return {
      ...node,
      key: nodeKey,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      degree: degreeMap.get(nodeKey) ?? 0,
      group: kindGroup[node.kind],
    };
  });

  const nodeKeys = new Set(nodes.map((node) => node.key));
  const edges: GraphEdge[] = relationGraph.edges
    .map((edge) => ({
      id: edge.id,
      sourceKey: key(edge.sourceKind, edge.source),
      targetKey: key(edge.targetKind, edge.target),
      label: edge.label,
    }))
    .filter((edge) => nodeKeys.has(edge.sourceKey) && nodeKeys.has(edge.targetKey));

  const selected = selectedKey ? nodes.find((node) => node.key === selectedKey) : nodes.find((node) => node.key === "canon:ardeni") ?? nodes[0];
  const relatedKeys = new Set<string>();
  if (selected) {
    relatedKeys.add(selected.key);
    for (const item of getRelatedNodes(selected.kind, selected.id)) {
      relatedKeys.add(key(item.node.kind, item.node.id));
    }
  }

  return { nodes, edges, selected, relatedKeys };
}

export function getGraphKinds() {
  return Object.keys(kindGroup) as RelationKind[];
}

export const graphPresets = [
  { id: "ardeni", label: "Ardeni", key: "canon:ardeni" },
  { id: "brine", label: "Brine", key: "character:brine" },
  { id: "wisteria", label: "Wisteria", key: "canon:wisteria-express" },
  { id: "glebiny", label: "Głębiny", key: "canon:glebiny" },
  { id: "piza", label: "Piżą", key: "canon:piza" },
] as const;

export function isGraphNodeKey(value: string | null | undefined) {
  if (!value) return false;
  const relationGraph = getRelationGraph();
  const nodeKeys = new Set(relationGraph.nodes.map((node) => key(node.kind, node.id)));
  return nodeKeys.has(value);
}
