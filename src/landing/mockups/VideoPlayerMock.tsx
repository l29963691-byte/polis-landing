import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { video } from '../content/site';
import { AssetArt } from './collection';

/** Único mockup interativo: alterna play/pause visual (sem mídia real). */
export function VideoPlayerMock() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-media bg-gradient-poster">
      <AssetArt seed={2} className="absolute inset-0 h-full w-full opacity-40" />
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-pressed={playing}
        aria-label={playing ? video.pause.text : video.play.text}
        className="absolute left-1/2 top-1/2 flex size-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-pill bg-surface/90 text-text shadow-float backdrop-blur transition-transform duration-[var(--dur-base)] ease-emphasized hover:scale-105"
      >
        {playing ? <Pause className="size-7 fill-current" /> : <Play className="ml-1 size-7 fill-current" />}
      </button>
    </div>
  );
}
