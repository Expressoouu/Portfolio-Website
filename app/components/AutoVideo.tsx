"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/** Plays while it crosses the middle of the screen, pauses once it leaves. */
export default function AutoVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() rejects when the browser blocks autoplay; the controls still work.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "-50% 0px" }, // shrinks the watched area to the centre line
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} muted playsInline {...props} />;
}
