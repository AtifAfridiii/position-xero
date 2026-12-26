'use client';

import { CHAPTERS, type ChapterId } from '@/lib/sceneProgress';

interface ChapterRailProps {
  activeChapter: ChapterId;
  visible: boolean;
}

/** Bottom-left chapter index. The two hairlines under each label fill with chapter progress (--chapter-p, 0..1). */
export function ChapterRail({ activeChapter, visible }: ChapterRailProps) {
  const active = CHAPTERS.findIndex((c) => c.id === activeChapter);
  return (
    <nav
      aria-label="Experience chapters"
      className={`fixed bottom-[32px] left-[4vw] z-[100] hidden gap-[28px] transition-[opacity,visibility] duration-300 ease-[ease] wide:flex flat:hidden ${
        visible ? '' : 'invisible opacity-0'
      }`}
    >
      {CHAPTERS.map((chapter, i) => (
        <a
          key={chapter.id}
          href={`#${chapter.anchorId}`}
          aria-current={i === active ? 'location' : undefined}
          className="font-mono-tech min-w-[56px] whitespace-nowrap text-[9px] leading-[12px] tracking-[0.22em]"
          style={{ color: i === active ? 'var(--ui-fg)' : 'var(--ui-rail)' }}
        >
          <span
            aria-hidden="true"
            className="mb-[7px] block h-[2px] w-[56px]"
            style={{ background: i === active ? 'var(--ui-accent)' : 'var(--ui-rule)' }}
          />
          {chapter.label}
          <span aria-hidden="true" className="mt-[7px] flex gap-[4px]">
            {[0, 1].map((half) => (
              <span key={half} className="h-px w-[26px] bg-[var(--ui-idle)]">
                <span
                  className="block h-full origin-left bg-[var(--ui-fill)]"
                  style={{
                    transform: `scaleX(${i < active ? 1 : i > active ? 0 : `clamp(0, var(--chapter-p, 0) * 2 - ${half}, 1)`})`,
                  }}
                />
              </span>
            ))}
          </span>
        </a>
      ))}
    </nav>
  );
}
