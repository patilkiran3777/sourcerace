import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * Muted, looping self-hosted clip that fills its (positioned) parent like object-fit: cover.
 * Loads when the box nears the viewport, pauses when it leaves. Browsers only allow
 * autoplay while muted, so sound is opt-in via the button.
 */
export default function InlineVideo({ src, title }) {
  const box = useRef(null);
  const video = useRef(null);
  const userPaused = useRef(false);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      const v = video.current;
      if (entry.isIntersecting) {
        setLoad(true);
        if (v && !userPaused.current) v.play().catch(() => {});
      } else if (v) v.pause();
    }, { rootMargin: '200px 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); } else { userPaused.current = true; v.pause(); }
  };
  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <>
      <div ref={box} className={`inline-yt ${ready ? 'is-ready' : ''}`} aria-hidden="true">
        {load && (
          <video
            ref={video}
            src={src}
            title={title}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            tabIndex={-1}
            onPlaying={() => { setReady(true); setPlaying(true); }}
            onPause={() => setPlaying(false)}
          />
        )}
      </div>
      {ready && (
        <div className="inline-yt__controls">
          <button type="button" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button type="button" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} aria-pressed={!muted}>
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      )}
    </>
  );
}
