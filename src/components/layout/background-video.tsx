"use client"

import React from 'react';

export function BackgroundVideo() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      {/* 
        INSTRUCTIONS:
        Upload your video file (e.g., background.mp4) to the 'public' folder 
        and update the 'src' attribute below to point to it.
      */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-background"
        poster="https://picsum.photos/seed/bg/1920/1080"
      >
        <source src="/background-video.mp4" type="video/mp4" />
        {/* Fallback image if video fails to load */}
      </video>
      <div className="video-overlay" />
    </div>
  );
}