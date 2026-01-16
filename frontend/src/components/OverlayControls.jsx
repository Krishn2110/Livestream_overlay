import React, { useState } from "react";
import axios from "axios";
import { Type, Image as ImageIcon, Loader2, PlusCircle } from "lucide-react";

const API_BASE_URL = "http://localhost:5000/overlays";

export default function OverlayControls({ onUpdate }) {
  const [activeType, setActiveType] = useState(null); // Track which button is loading

  const handleAddOverlay = async (config) => {
    setActiveType(config.type);
    try {
      await axios.post(API_BASE_URL, config);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Failed to add overlay:", error);
    } finally {
      setActiveType(null);
    }
  };

  return (
    <div className="font-['Poppins'] bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm shadow-xl">
      <div className="flex items-center gap-2 mb-6">
        <PlusCircle className="text-blue-500 w-5 h-5" />
        <h2 className="text-white font-semibold text-lg">Stream Assets</h2>
      </div>

      <div className="space-y-4">
        {/* Add Text Button */}
        <button
          disabled={!!activeType}
          onClick={() => handleAddOverlay({
            type: "text",
            content: "LIVE NOW",
            x: 40, y: 40, width: 150, height: 50
          })}
          className="group w-full flex items-center justify-between bg-slate-800 hover:bg-blue-600 disabled:bg-slate-800/50 p-4 rounded-lg transition-all duration-200 border border-slate-700 hover:border-blue-400"
        >
          <div className="flex items-center gap-3">
            <div className="bg-slate-700 group-hover:bg-blue-500 p-2 rounded-md transition-colors">
              <Type className="text-slate-200 group-hover:text-white w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-white text-sm font-medium">Text Overlay</p>
              <p className="text-slate-400 text-xs group-hover:text-blue-100">Add dynamic labels</p>
            </div>
          </div>
          {activeType === "text" ? (
            <Loader2 className="animate-spin text-white w-5 h-5" />
          ) : (
            <span className="text-slate-500 group-hover:text-white text-xl">+</span>
          )}
        </button>

        {/* Add Logo Button */}
        <button
          disabled={!!activeType}
          onClick={() => handleAddOverlay({
            type: "image",
            content: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
            x: 100, y: 100, width: 80, height: 80
          })}
          className="group w-full flex items-center justify-between bg-slate-800 hover:bg-indigo-600 disabled:bg-slate-800/50 p-4 rounded-lg transition-all duration-200 border border-slate-700 hover:border-indigo-400"
        >
          <div className="flex items-center gap-3">
            <div className="bg-slate-700 group-hover:bg-indigo-500 p-2 rounded-md transition-colors">
              <ImageIcon className="text-slate-200 group-hover:text-white w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-white text-sm font-medium">Branding Logo</p>
              <p className="text-slate-400 text-xs group-hover:text-indigo-100">Upload SVG/PNG</p>
            </div>
          </div>
          {activeType === "image" ? (
            <Loader2 className="animate-spin text-white w-5 h-5" />
          ) : (
            <span className="text-slate-500 group-hover:text-white text-xl">+</span>
          )}
        </button>
      </div>

      <p className="mt-6 text-[10px] text-center text-slate-500 uppercase tracking-widest font-bold">
        v2.0 Overlay Manager
      </p>
    </div>
  );
}