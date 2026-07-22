"use client";

import { useState } from "react";

type ProjectMediaProps = {
  project: {
    number: string;
    name: string;
    media: {
      type: string;
      src: string;
      alt: string;
    };
  };
};

export function ProjectMedia({ project }: ProjectMediaProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    project.media.src ? "loading" : "error",
  );
  const isReady = status === "loaded";
  const hasError = status === "error";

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
          onCanPlay={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          playsInline
          preload="metadata"
        >
          <source src={project.media.src} />
          {project.media.alt}
        </video>
      ) : null}

      {!hasError && project.media.type === "image" && project.media.src ? (
        <img
          alt={project.media.alt}
          decoding="async"
          loading="lazy"
          onError={() => setStatus("error")}
          onLoad={() => setStatus("loaded")}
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
