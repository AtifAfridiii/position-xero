'use client';

import { CHAPTERS, type ChapterId } from '@/lib/sceneProgress';

interface ChapterRailProps {
  activeChapter: ChapterId;
  visible: boolean;
}

/** Bottom-left chapter index: hairline above each label, accent line on the active one. */
export function ChapterRail({ activeChapter, visible }: ChapterRailProps) {
  if (!visible) return null;
  return (
    <nav
      aria-label="Experience chapters"
      className="fixed bottom-8 left-[58px] z-[100] hidden gap-7 text-[var(--ui-fg)] sm:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeChapter;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.anchorId}`}
            aria-current={isActive ? 'location' : undefined}
            className="font-mono-tech min-w-[56px] whitespace-nowrap border-t-2 pt-2.5 text-[9px] tracking-[0.18em] transition-colors"
            style={{
              borderColor: isActive ? 'var(--ui-accent)' : 'var(--ui-rule)',
              color: isActive ? 'var(--ui-fg)' : 'var(--ui-muted)',
            }}
          >
            {chapter.label}
          </a>
        );
      })}
    </nav>
  );
}
