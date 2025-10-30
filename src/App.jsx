import React, { useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000"); // তোমার সার্ভার এর URL

function App() {
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-5">🎥 Screen Share App</h1>

      <button
        onClick={startShare}
        className="bg-pink-600 hover:bg-pink-700 px-4 py-2 rounded-md"
      >
        Start Screen Share
      </button>

      <video id="screen-video" autoPlay playsInline className="mt-5 w-2/3"></video>
    </div>
  );
}

async function startShare() {
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
    const video = document.getElementById("screen-video");
    video.srcObject = stream;
  } catch (error) {
    console.error("Error sharing screen:", error);
  }
}

export default App;
