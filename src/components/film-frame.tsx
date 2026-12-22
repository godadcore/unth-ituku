"use client";

import { useLayoutEffect, useRef } from "react";

function pauseYouTube(frame: HTMLIFrameElement | null) {
  frame?.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func: "pauseVideo", args: "" }),
    "*",
  );
}

export function FilmFrame({
  title,
  youtubeId,
  src,
}: {
  title: string;
  youtubeId?: string;
  src?: string;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    return () => {
      video?.pause();
      pauseYouTube(frame);
    };
  }, []);

  return (
    <figure className="film-frame">
      {youtubeId ? (
        <iframe
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?enablejsapi=1`}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video ref={videoRef} controls preload="metadata" src={src} title={title} />
      )}
    </figure>
  );
}
