import { youtubeEmbed, youtubeId } from "@/lib/youtube";

export function YoutubePlayer({
  url,
  title,
  autoplay = false,
}: {
  url: string;
  title: string;
  autoplay?: boolean;
}) {
  const id = youtubeId(url);
  if (!id) {
    return <p className="empty">Link YouTube không đúng: {url}</p>;
  }

  return (
    <div className="yt">
      <iframe
        src={youtubeEmbed(id, autoplay)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
