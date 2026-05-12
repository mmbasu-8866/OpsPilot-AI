"use client";

import React from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function BackgroundVideo() {
  const poster = PlaceHolderImages.find(
    (img) => img.id === "bg-poster",
  )?.imageUrl;

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-background h-full w-full object-cover"
        poster={poster}
      >
        <source src="/background-video.mp4" type="video/mp4" />
      </video>
      <div className="video-overlay" />
    </div>
  );
}
