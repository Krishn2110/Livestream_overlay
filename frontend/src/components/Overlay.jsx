import React, { useRef, useState, useEffect } from "react";
import Draggable from "react-draggable";
import { ResizableBox } from "react-resizable";
import axios from "axios";
import { Trash2, GripHorizontal, Move } from "lucide-react";
import "react-resizable/css/styles.css";

const API_BASE = "http://localhost:5000/overlays";

export default function Overlay({ overlay, onDelete }) {
  const nodeRef = useRef(null);

  const [isFocused, setIsFocused] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(overlay.content);

  // Sync local text if overlay changes from server
  useEffect(() => {
    setText(overlay.content);
  }, [overlay.content]);

  const updateServer = async (updates) => {
    try {
      await axios.put(`${API_BASE}/${overlay._id}`, updates);
    } catch (err) {
      console.error("Failed to sync overlay:", err);
    }
  };

  const saveText = () => {
    if (text.trim() === "") return;
    updateServer({ content: text });
    setIsEditing(false);
  };

  return (
    <Draggable
      nodeRef={nodeRef}
      defaultPosition={{ x: overlay.x, y: overlay.y }}
      onStop={(e, data) => updateServer({ x: data.x, y: data.y })}
      onStart={() => setIsFocused(true)}
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className={`absolute z-50 transition-shadow duration-200 font-['Poppins']
          ${isFocused ? "ring-2 ring-blue-500 shadow-2xl" : ""}
        `}
        style={{ pointerEvents: "auto" }}
        onMouseEnter={() => setIsFocused(true)}
        onMouseLeave={() => {
          setIsFocused(false);
          setIsEditing(false);
        }}
      >
        {/* Context Toolbar */}
        <div
          className={`absolute -top-10 left-0 flex items-center gap-2 transition-opacity duration-200
            ${isFocused ? "opacity-100" : "opacity-0"}
          `}
        >
          <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-lg shadow-lg">
            <Move className="w-3 h-3 text-blue-400" />
            <span className="text-[10px] text-white font-bold uppercase tracking-tighter">
              {overlay.type}
            </span>
            <div className="w-px h-3 bg-slate-700 mx-1" />
            <button
              onClick={() => onDelete(overlay._id)}
              className="hover:text-red-400 text-slate-400 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <ResizableBox
          width={overlay.width}
          height={overlay.height}
          minConstraints={[50, 20]}
          maxConstraints={[800, 600]}
          resizeHandles={["se"]}
          onResizeStop={(e, { size }) =>
            updateServer({ width: size.width, height: size.height })
          }
          handle={
            <div
              className={`absolute bottom-0 right-0 cursor-se-resize p-1 transition-opacity
                ${isFocused ? "opacity-100" : "opacity-0"}
              `}
            >
              <div className="w-3 h-3 bg-white border-2 border-blue-500 rounded-full shadow-md" />
            </div>
          }
        >
          <div
            className={`relative w-full h-full flex items-center justify-center p-2 rounded-md transition-colors
              ${isFocused ? "bg-blue-500/10" : "bg-transparent"}
            `}
          >
            {/* TEXT OVERLAY (EDITABLE) */}
            {overlay.type === "text" ? (
              isEditing ? (
                <input
                  value={text}
                  autoFocus
                  onChange={(e) => setText(e.target.value)}
                  onBlur={saveText}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveText();
                    if (e.key === "Escape") {
                      setText(overlay.content);
                      setIsEditing(false);
                    }
                  }}
                  className="bg-black/70 text-white text-center font-bold outline-none w-full rounded px-2 py-1"
                />
              ) : (
                <p
                  onDoubleClick={() => setIsEditing(true)}
                  className="text-white font-bold text-center drop-shadow-lg select-none m-0 cursor-text"
                  style={{ fontSize: "clamp(12px, 2vw, 32px)" }}
                >
                  {overlay.content}
                </p>
              )
            ) : (
              <img
                src={overlay.content}
                alt=""
                className="w-full h-full object-contain pointer-events-none select-none"
              />
            )}

            {/* Drag hint */}
            {isFocused && overlay.type === "text" && !isEditing && (
              <div className="absolute top-1 left-1/2 -translate-x-1/2 opacity-20">
                <GripHorizontal className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        </ResizableBox>
      </div>
    </Draggable>
  );
}
