'use client';

interface ExperienceLoaderProps {
  visible: boolean;
  progress: number;
  label: string;
  onDismiss: () => void;
}

export function ExperienceLoader({
  visible,
  progress,
  label,
  onDismiss,
}: ExperienceLoaderProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={onDismiss}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#05070A] px-6 text-center transition-opacity duration-500 cursor-pointer"
    >
      <p className="font-mono-tech mb-5 text-[11px] uppercase tracking-[0.26em] text-[#2EE6FF]">
        Position Xero
      </p>
      <p className="font-display max-w-2xl text-2xl font-semibold tracking-tight text-[#F2F5F7] sm:text-4xl text-balance">
        Web development &amp; SEO for service businesses.
      </p>
      <div className="mt-10 h-[2px] w-56 overflow-hidden bg-[rgba(242,245,247,0.14)]">
        <div
          className="h-full bg-[#2EE6FF] transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${Math.max(0.05, Math.min(1, progress / 100))})` }}
        />
      </div>
      <p className="font-mono-tech mt-3 text-[11px] tracking-[0.12em] text-[#74818C]">
        {label}
      </p>
    </div>
  );
}
