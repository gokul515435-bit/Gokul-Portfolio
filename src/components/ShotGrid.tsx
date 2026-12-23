import type { PortfolioMedia } from '../data/types';
import { MediaTile } from './MediaTile';

/** Vertical clips side by side at their own ratio. They play, silent and looping, while on screen. */
export function ShotGrid({ shots, label, large }: { shots: PortfolioMedia[]; label: string; large?: boolean }) {
  return (
    <div className={`shots${large ? ' shots--large' : ''}`} role="group" aria-label={label}>
      {shots.map((m) => {
        const ratio = m.width / m.height;
        return (
          <MediaTile
            key={m.id}
            id={m.id}
            media={m}
            title={m.caption}
            frame={{ ratio, span: 1, desktop: ratio, mobile: ratio, letterboxed: false }}
            autoInView
          />
        );
      })}
    </div>
  );
}
