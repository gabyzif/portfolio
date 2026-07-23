"use client";

import { useState } from "react";

type ProjectMediaProps = {
  project: {
    number: string;
    name: string;
    media: {
      type: string;
      src: string;
      poster?: string;
      alt: string;
    };
  };
};

export function ProjectMedia({ project }: ProjectMediaProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    project.media.type === "image" ? "loaded" : project.media.src ? "loading" : "error",
  );
  const isReady = status === "loaded";
  const hasError = status === "error";
  const markLoaded = () => setStatus("loaded");
  const markErrored = () => setStatus("error");

  return (
    <div
      className={`media-frame ${isReady ? "is-loaded" : ""} ${
        hasError ? "is-error" : ""
      }`}
    >
      {!hasError && project.media.type === "video" && project.media.src ? (
        <video
          aria-label={project.media.alt}
          autoPlay
          loop
          muted
          onCanPlay={markLoaded}
          onError={markErrored}
          onLoadedData={markLoaded}
          onLoadedMetadata={markLoaded}
          onPlaying={markLoaded}
          poster={project.media.poster}
          playsInline
          preload="auto"
          ref={(video) => {
            if (!video) {
              return;
            }

            if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
              markLoaded();
              return;
            }

            video.load();
          }}
        >
          <source src={project.media.src} />
          {project.media.alt}
        </video>
      ) : null}

      {!hasError && project.media.poster ? (
        <img
          alt=""
          className="media-poster"
          decoding="async"
          loading="lazy"
          src={project.media.poster}
        />
      ) : null}

      {!hasError && project.media.type === "image" && project.media.src ? (
        <img
          alt={project.media.alt}
          decoding="async"
          loading="eager"
          onError={markErrored}
          onLoad={markLoaded}
          src={project.media.src}
        />
      ) : null}

      <div
        className="media-placeholder media-loading"
        role="img"
        aria-label={project.media.alt}
      >
        <span>{project.number}</span>
        <strong>{hasError ? project.name : "Loading preview"}</strong>
      </div>
    </div>
  );
}
