import season1 from "@/data/season-1.json";

export type TimelinePhaseId = "opening" | "investigation" | "descent" | "answer";

export interface TimelinePhase {
  id: TimelinePhaseId;
  label: string;
  range: string;
  summary: string;
}

export interface TimelineEvent {
  id: string;
  episodeId: string;
  number: number;
  title: string;
  phase: TimelinePhaseId;
  knowledgeLayer: string;
  summary: string;
  mysteryTrace: string;
  status: string;
  route: string;
}

export const timelinePhases: TimelinePhase[] = [
  {
    id: "opening",
    label: "Nieciągłość",
    range: "Odcinki 1–3",
    summary: "Miasto zauważa brak danych, a społeczeństwo zaczyna przetwarzać incydent Wisterii.",
  },
  {
    id: "investigation",
    label: "Warstwy poznania",
    range: "Odcinki 4–8",
    summary: "Dźwięk, biologia, brak, skala i astronomia ujawniają, że mapa miasta jest za płytka.",
  },
  {
    id: "descent",
    label: "Zejście",
    range: "Odcinki 9–11",
    summary: "Wystawa aktywuje wspólnotę, ekipa schodzi na Poziom Dolny, a Stary System odpowiada.",
  },
  {
    id: "answer",
    label: "Oddech Brzegu",
    range: "Odcinek 12",
    summary: "Wisteria przechodzi przez pamięć ruchu, HUD klasyfikuje incydent, a Brine płynie ku Głębinom.",
  },
];

export function getTimelinePhase(number: number): TimelinePhaseId {
  if (number <= 3) return "opening";
  if (number <= 8) return "investigation";
  if (number <= 11) return "descent";
  return "answer";
}

export function getTimelineEvents(): TimelineEvent[] {
  return season1.episodes.map((episode) => ({
    id: `timeline-${episode.id}`,
    episodeId: episode.id,
    number: episode.number,
    title: episode.title,
    phase: getTimelinePhase(episode.number),
    knowledgeLayer: episode.knowledgeLayer,
    summary: episode.summary,
    mysteryTrace: episode.mysteryTrace,
    status: episode.status,
    route: `/archive/${episode.id}`,
  }));
}

export function getTimelineStats() {
  const events = getTimelineEvents();
  const layerRoots = new Set(events.map((event) => event.knowledgeLayer.split("/")[0]?.trim()).filter(Boolean));
  return {
    events: events.length,
    phases: timelinePhases.length,
    layerRoots: layerRoots.size,
    fullEpisodes: events.filter((event) => event.status === "available").length,
    metadataOnly: events.filter((event) => event.status === "metadata-only").length,
  };
}
