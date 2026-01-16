import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Overlay from "./Overlay";
import { WifiOff, Layers, RefreshCw } from "lucide-react";

const API_URL = "http://localhost:5000/overlays";
const REFRESH_INTERVAL = 3000;

export default function OverlayCanvas() {
  const [overlays, setOverlays] = useState([]);
  const [error, setError] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchOverlays = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await axios.get(API_URL);
      setOverlays(res.data);
      if (error) setError(null);
    } catch (err) {
      setError("Sync Lost");
    } finally {
      // Small delay for smooth UI transition
      setTimeout(() => setIsSyncing(false), 500);
    }
  }, [error]);

  const deleteOverlay = async (id) => {
    setOverlays((prev) => prev.filter((o) => o._id !== id));
    try {
      await axios.delete(`${API_URL}/${id}`);
    } catch (err) {
      fetchOverlays();
    }
  };

  useEffect(() => {
    fetchOverlays();
    const interval = setInterval(fetchOverlays, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchOverlays]);

  return (
    <div className="absolute inset-0 z-50 pointer-events-none font-['Poppins']">
      
      {/* Top Status Bar - Shows Connection Health */}
      <div className="absolute top-4 right-4 flex items-center gap-3 pointer-events-none">
        {isSyncing && !error && (
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
            <RefreshCw className="w-3 h-3 text-blue-400 animate-spin" />
            <span className="text-[10px] text-white/70 font-medium tracking-wider uppercase">Syncing</span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 bg-red-500/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg animate-pulse pointer-events-auto">
            <WifiOff className="w-3 h-3 text-white" />
            <span className="text-[10px] text-white font-bold tracking-wider uppercase">{error}</span>
          </div>
        )}
      </div>

      {/* Empty State Illustration */}
      {overlays.length === 0 && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/5">
          <div className="bg-white/5 p-6 rounded-full border border-white/10 mb-4">
            <Layers className="w-12 h-12 text-white/20" />
          </div>
          <p className="text-white/30 text-sm font-light tracking-widest uppercase">
            No active stream layers
          </p>
        </div>
      )}

      {/* Render Active Overlays */}
      {overlays.map((o) => (
        <Overlay
          key={o._id}
          overlay={o}
          onDelete={() => deleteOverlay(o._id)}
        />
      ))}
      
      {/* Safe Area Guides (Visible on hover/active) */}
      <div className="absolute inset-8 border border-white/5 rounded-xl border-dashed pointer-events-none" />
    </div>
  );
}