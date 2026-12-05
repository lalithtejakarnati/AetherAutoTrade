"use client";

import { useEffect, useRef, useState } from "react";

interface HeroVideoProps {
  prefersReducedMotion: boolean;
  onVideoError: () => void;
}

export function HeroVideo({ prefersReducedMotion, onVideoError }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setHasError(true);
          onVideoError();
        });
    }

    return () => {
      video.pause();
    };
  }, [prefersReducedMotion, onVideoError]);

  if (hasError) return null;

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 w-full h-full object-cover opacity-60"
      autoPlay
      muted
      loop
      playsInline
      poster="/hero-static.jpg"
      aria-hidden="true"
      onError={() => {
        setHasError(true);
        onVideoError();
      }}
    >
      <source src="/hero-fallback.mp4" type="video/mp4" />
      <source src="/hero-fallback.webm" type="video/webm" />
    </video>
  );
}