'use client';

import { CHAPTERS, type ChapterId } from '@/lib/sceneProgress';

interface ChapterRailProps {
  activeChapter: ChapterId;
  visible: boolean;
  progress: number;
}

export function ChapterRail({ activeChapter, visible, progress }: ChapterRailProps) {
  if (!visible) return null;

  return (
    <nav
      aria-label="Experience chapters"
      className="fixed bottom-5 left-5 right-5 z-[100] hidden sm:flex sm:right-auto sm:left-8 md:left-14 items-center gap-4 border-t border-[rgba(242,245,247,0.14)] bg-[#05070A]/82 px-4 py-2.5"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeChapter;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.anchorId}`}
            aria-current={isActive ? 'location' : undefined}
            className={`font-mono-tech whitespace-nowrap shrink-0 text-[10px] tracking-[0.14em] transition-colors ${
              isActive
                ? 'text-[#2EE6FF]'
                : 'text-[#74818C] hover:text-[#D6DDE3]'
            }`}
          >
            {chapter.label}
          </a>
        );
      })}
      <div
        aria-hidden="true"
        className="ml-2 h-[2px] w-16 bg-[rgba(242,245,247,0.16)] overflow-hidden"
      >
        <div
          className="h-full bg-[#2EE6FF] origin-left"
          style={{ transform: `scaleX(${Math.max(0.03, Math.min(1, progress))})` }}
        />
      </div>
    </nav>
  );
}
