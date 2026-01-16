import VideoPlayer from "./components/VideoPlayer";
import OverlayCanvas from "./components/OverlayCanvas";
import OverlayControls from "./components/OverlayControls";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial", background: "#0f172a", minHeight: "100vh", color: "white" }}>
      <header style={{ padding: 20, textAlign: "center", fontSize: 24 }}>
        🎥 RTSP Livestream Overlay Application
      </header>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 400, border: "2px solid #334155" }}>
          <VideoPlayer />
          <OverlayCanvas />
        </div>
      </div>

      <OverlayControls />
    </div>
  );
}
