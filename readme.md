# RTSP Livestream Overlay Web Application

## 📌 Project Overview
This project is a web-based application that plays a livestream video and allows users to add, manage, and display custom overlays (text or images) on top of the video in real time.

Since modern web browsers do not support RTSP streams directly, the RTSP stream is converted into HLS format using FFmpeg. The HLS stream is then played in the browser, and overlays are rendered dynamically using React.

---

## 🎯 Features
- Livestream video playback in the browser
- RTSP support via RTSP → HLS conversion
- Text overlays (e.g., LIVE, captions)
- Image / logo overlays
- Drag and drop overlays
- Resize overlays
- Delete overlays
- Overlay data persistence using MongoDB
- Backend CRUD APIs for overlays

---

## 🛠️ Technology Stack

### Frontend
- Vite + React + tailwind
- hls.js (for HLS video playback)
- react-draggable (for dragging overlays)
- react-resizable (for resizing overlays)

### Backend
- Python (Flask)
- Flask-CORS
- MongoDB Atlas (cloud database)

### Video Streaming
- FFmpeg (RTSP → HLS conversion)

---

## 🏗️ Project Architecture
1. RTSP stream is converted into HLS format using FFmpeg.
2. The HLS stream (`.m3u8` and `.ts` files) is served to the frontend.
3. React frontend plays the video using hls.js.
4. Users add, move, resize, or delete overlays.
5. Overlay data is stored and managed via Flask APIs.
6. MongoDB Atlas stores overlay configurations permanently.

---

## 📁 Project Structure

Livestream_overlay/
├── backend/
│ ├── app.py
│ ├── requirements.txt
│ └── .env
│
├── frontend/
│ ├── public/
│ │ └── stream/
│ │ ├── stream.m3u8
│ │ └── stream0.ts
│ ├── src/
│ │ └── components/
│ │ ├── VideoPlayer.jsx
│ │ ├── Overlay.jsx
│ │ ├── OverlayCanvas.jsx
│ │ └── OverlayControls.jsx
│ └── package.json
│
└── README.md



---

## ⚙️ Installation & Setup

### 1️⃣ Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py 


---


### 2️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev


---

### 3️⃣ Video Stream Setup (HLS)
```bash
ffmpeg -i test.mp4 -c:v libx264 -c:a aac -f hls -hls_time 2 stream.m3u8
