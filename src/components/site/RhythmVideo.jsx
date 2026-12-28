import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VIDEO_SRC = '/media/mojigana-rhythm-gameplay.mp4';
const POSTER_SRC = '/media/rhythm-poster.webp';

const RhythmVideo = ({ isDark }) => {
  const [active, setActive] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const el = videoRef.current;
    if (!el) return;
    const playAttempt = el.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(() => {});
    }
  }, [active]);

  return (
    <div className="phone-frame relative mx-auto w-[min(100%,280px)]">
      {active ? (
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          controls
          playsInline
          preload="auto"
          width="720"
          height="1450"
        >
          Your browser cannot play this gameplay video.
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="relative block w-full text-left"
          aria-label="Play the rhythm game gameplay video"
        >
          <img
            src={POSTER_SRC}
            alt="Rhythm game showing hiragana falling on the beat"
            width="720"
            height="1450"
            loading="lazy"
            decoding="async"
          />
          <span
            className={`absolute inset-0 flex items-center justify-center ${
              isDark ? 'bg-black/35' : 'bg-black/25'
            }`}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7cff6b] px-5 py-3 text-sm font-black uppercase tracking-wider text-[#07110a] shadow-lg">
              <Play size={18} fill="currentColor" />
              Play video
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

export default RhythmVideo;
