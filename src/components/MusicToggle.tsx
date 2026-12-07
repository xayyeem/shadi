import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(
      'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3'
    );
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full border border-champagne/60 bg-ivory/90 backdrop-blur flex items-center justify-center shadow-[0_4px_20px_rgba(197,164,109,0.25)] hover:bg-white transition-colors"
    >
      {playing ? (
        <Music className="w-4 h-4 text-champagne" strokeWidth={1.5} />
      ) : (
        <VolumeX className="w-4 h-4 text-charcoal/50" strokeWidth={1.5} />
      )}
    </button>
  );
}
