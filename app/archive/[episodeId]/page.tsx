import season1 from "@/data/season-1.json";
import { EpisodeReaderClient } from "@/components/EpisodeReaderClient";

export function generateStaticParams() {
  return season1.episodes.map((episode) => ({ episodeId: episode.id }));
}

export default function EpisodePage({ params }: { params: { episodeId: string } }) {
  const episode = season1.episodes.find((item) => item.id === params.episodeId) || season1.episodes[0];
  const index = season1.episodes.findIndex((item) => item.id === episode.id);
  const previousEpisode = season1.episodes[index - 1];
  const nextEpisode = season1.episodes[index + 1];

  return (
    <EpisodeReaderClient
      episode={episode}
      previousEpisode={previousEpisode}
      nextEpisode={nextEpisode}
    />
  );
}
