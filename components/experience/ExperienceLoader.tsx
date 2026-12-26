'use client';

const TAGLINE = 'Web development & SEO for service businesses.';
/** Stand-in letters that the real line types over. Fixed, so server and client agree. */
const STAND_IN = TAGLINE.replace(/\S/g, (_, i: number) => 'XERO'[((i * i + 3 * i) % 11) % 4]);

const MARK =
  'M293.5 162.3H435L500 219.5L565 162.3H706.5V283.8L640.2 341L706.5 398.6V520.3H565L500 463L435 520.3H293.5V398.6L359.8 341L293.5 283.8Z';
const LEVELS = [162.8, 283.8, 341, 398.6, 519.6, 529.2];

/** Construction drawing of the X on a 1000 by 800 sheet. It first fits the window, then (`cover`) fills it. */
function Plan({ cover = false }: { cover?: boolean }) {
  return (
    <svg
      viewBox="0 0 1000 800"
      preserveAspectRatio={`xMidYMid ${cover ? 'slice' : 'meet'}`}
      className={`px-plan absolute inset-0 h-full w-full overflow-visible ${cover ? 'px-plan-cover' : ''}`}
    >
      <g opacity={cover ? 0.12 : 0.47}>
        {[1, -1].map((way) =>
          [-12.7, 0, 12.7].map((off) => (
            <path key={`${way}${off}`} pathLength={1} style={{ animationDelay: way > 0 ? '0.18s' : '0.06s' }} d={`M${500 + off - way * 1040} -559L${500 + off + way * 1040} 1241`} />
          )),
        )}
      </g>
      <g opacity={cover ? 0.06 : 0.35}>
        {LEVELS.map((y, i) => (
          <path key={y} pathLength={1} shapeRendering="crispEdges" strokeOpacity={i ? 0.7 : 1} style={{ animationDelay: '0.1s' }} d={i % 2 ? `M-500 ${y}H1500` : `M1500 ${y}H-500`} />
        ))}
        <path className="px-plan-dash" strokeOpacity={0.7} d="M293.5 100.5V680M706.5 100.5V680M500 160V640M260 121.7L740 601.7M740 121.7L260 601.7" />
        <circle className="px-plan-dash" strokeOpacity={0.7} cx="500" cy="361.7" r="238.5" />
        <circle className="px-plan-dash" strokeOpacity={0.7} cx="500" cy="361.7" r="118.6" />
      </g>
      <g className="px-plan-ink" opacity={cover ? 0.29 : 0.82}>
        <path data-mark pathLength={1} d={MARK} />
        <path pathLength={1} style={{ animationDelay: '0.9s', animationDuration: '0.12s' }} d="M422 341H578" />
      </g>
    </svg>
  );
}

/**
 * Loading screen. The plan is drawn, the line is typed and the X is inked by CSS alone, so it runs before any
 * script has loaded. With `opening` the sheet clears and the scene behind it takes over.
 */
export function ExperienceLoader({ opening, onDismiss }: { opening: boolean; onDismiss: () => void }) {
  return (
    <div role="status" onClick={onDismiss} data-opening={opening || undefined} className="px-loader fixed inset-0 z-[9999] overflow-hidden">
      <div aria-hidden="true" className="px-sheet absolute inset-0 bg-black">
        <Plan />
      </div>
      {opening && (
        <div aria-hidden="true" className="absolute inset-0">
          <Plan cover />
        </div>
      )}
      <p className="px-tagline font-mono-tech absolute left-1/2 top-[calc(50%+14vmax)] -translate-x-1/2 -translate-y-[150%] whitespace-pre text-[max(11px,0.7vw)] font-light leading-[1.4]">
        <span className="px-typed block">{TAGLINE}</span>
        <span aria-hidden="true" className="px-stand-in absolute inset-0 text-[#A9ABAD]">{STAND_IN}</span>
      </p>
    </div>
  );
}
