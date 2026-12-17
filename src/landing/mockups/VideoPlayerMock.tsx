import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { video as V } from '../content/mock-data';
import { video } from '../content/site';
import { AssetArt } from './collection';

/** Único mockup interativo: alterna play/pause visual (sem mídia real). */
export function VideoPlayerMock() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-poster shadow-overlay">
      <AssetArt seed={2} className="absolute inset-0 h-full w-full opacity-40" />
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-pressed={playing}
        aria-label={playing ? video.pause.text : video.play.text}
        className="absolute left-1/2 top-1/2 flex size-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-pill bg-surface text-action shadow-float transition-transform duration-[var(--dur-base)] ease-emphasized hover:scale-105"
      >
        {playing ? <Pause className="size-7 fill-action" /> : <Play className="ml-1 size-7 fill-action" />}
      </button>
      <div aria-hidden className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-pill bg-surface/80 px-4 py-2 backdrop-blur sm:inset-x-6 sm:bottom-6">
        <span className="tabular text-label">{playing ? '0:12' : V.current}</span>
        <span className="h-1 flex-1 overflow-hidden rounded-pill bg-field">
          <span className="block h-full rounded-pill bg-action transition-[width] duration-[var(--dur-slow)]" style={{ width: playing ? '9%' : '0%' }} />
        </span>
        <span className="tabular text-label text-muted">{V.duration}</span>
      </div>
    </div>
  );
}
