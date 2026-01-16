import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

export default function VideoPlayer({
  src = "/stream/stream.m3u8",
  title = "Live Stream",
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls;

    const sourceWithCacheBust = `${src}?v=${Date.now()}`;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 0,
      });

      hls.loadSource(sourceWithCacheBust);
      hls.attachMedia(video);

      hls.on(Hls.Events.ERROR, (_, data) => {
        console.error("HLS error:", data);
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            hls.startLoad();
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
          } else {
            hls.destroy();
          }
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = sourceWithCacheBust;
    }

    return () => {
      if (hls) {
        hls.destroy();   // 🔴 VERY IMPORTANT
      }
    };
  }, [src]);

  return (
    <div className="font-['Poppins'] w-full max-w-4xl mx-auto p-4">
      <div className="relative group overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-linear-to-b from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <h3 className="text-white font-semibold text-sm tracking-wide">
              {title}
            </h3>
          </div>
        </div>

        {/* Video */}
        <video
          ref={videoRef}
          className="w-full aspect-video object-cover cursor-pointer"
          controls
          playsInline
          autoPlay
          muted     // 🔴 REQUIRED
        />

        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
      </div>

      <div className="mt-4 flex items-center justify-between px-2">
        <div className="flex gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> HD
          </span>
          <span>Live Preview</span>
        </div>
        <button className="text-xs font-semibold text-blue-500 hover:text-blue-400 transition-colors">
          Settings
        </button>
      </div>
    </div>
  );
}
