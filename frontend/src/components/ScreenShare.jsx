
import React, { useEffect, useRef, useState } from "react";

export default function ScreenShare() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const stopSharing = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }

    setSharing(false);
  };

  const startSharing = async () => {
    setError("");

    try {
      if (!navigator.mediaDevices?.getDisplayMedia) {
        throw new Error("Screen sharing is not supported by this browser.");
      }

      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: 30,
        },
        audio: false,
      });

      streamRef.current = stream;

      const video = videoRef.current;

      if (video) {
        video.srcObject = stream;

        await new Promise((resolve) => {
          if (video.readyState >= 1) {
            resolve();
          } else {
            video.onloadedmetadata = resolve;
          }
        });

        await video.play();
      }

      const track = stream.getVideoTracks()[0];

      track?.addEventListener("ended", () => {
        streamRef.current = null;

        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }

        setSharing(false);
      }, { once: true });

      setSharing(true);
    } catch (err) {
      if (err.name !== "NotAllowedError") {
        setError(err.message || "Unable to share your screen.");
      }
    }
  };

  return (
    <>
      {!sharing ? (
        <section className="screen-share-start">
          <div>
            <h3>Screen Sharing</h3>
            <p>Share your screen during the interview.</p>
          </div>

          <button onClick={startSharing}>
            Share Screen
          </button>

          {error && <p className="screen-share-error">{error}</p>}
        </section>
      ) : (
        <div className="screen-share-fullscreen">
          <div className="screen-share-toolbar">
            <span>
              <span className="screen-share-live-dot" />
              Screen sharing is active
            </span>

            <button onClick={stopSharing}>
              Stop Sharing
            </button>
          </div>

          <div className="screen-share-video-container">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}
