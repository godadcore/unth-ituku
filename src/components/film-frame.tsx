export function FilmFrame({
  title,
  youtubeId,
  src,
}: {
  title: string;
  youtubeId?: string;
  src?: string;
}) {
  return (
    <figure className="film-frame">
      {youtubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video controls preload="metadata" src={src} title={title} />
      )}
    </figure>
  );
}
