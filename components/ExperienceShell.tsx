'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CALCULATOR_BOUNDS,
  calculateMissedRevenue,
  type RevenueInputs,
} from '@/lib/calculator';
import { getActiveChapter, type ChapterId } from '@/lib/sceneProgress';
import { Header } from './navigation/Header';
import { ChapterRail } from './navigation/ChapterRail';
import { ExperienceLoader } from './experience/ExperienceLoader';
import { ExperienceActs } from './sections/ExperienceActs';
import { EditorialBand } from './sections/EditorialBand';

const ExperienceCanvas = dynamic(
  () =>
    import('./experience/ExperienceCanvas').then((mod) => mod.ExperienceCanvas),
  { ssr: false },
);

export function ExperienceShell() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('demand');
  const [loadPercent, setLoadPercent] = useState(12);
  const [loadLabel, setLoadLabel] = useState('Initializing 3D studio...');
  const [showLoader, setShowLoader] = useState(true);
  const [inRunway, setInRunway] = useState(true);

  const [calcInputs, setCalcInputs] = useState<RevenueInputs>({
    customerValue: CALCULATOR_BOUNDS.customerValue.defaultValue,
    monthlyLeads: CALCULATOR_BOUNDS.monthlyLeads.defaultValue,
    closeRatePercent: CALCULATOR_BOUNDS.closeRatePercent.defaultValue,
  });

  const calcResult = useMemo(() => calculateMissedRevenue(calcInputs), [calcInputs]);

  // Honor ?autostart=1 to dismiss loader immediately for testing & quick access
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const delay = params.get('autostart') === '1' ? 0 : 3800;
    const timer = window.setTimeout(() => setShowLoader(false), delay);
    return () => window.clearTimeout(timer);
  }, []);

  const handleScrollProgress = useCallback((p: number) => {
    setScrollProgress(p);
    setActiveChapter(getActiveChapter(p).id);
    setInRunway(p < 0.995);
  }, []);

  const handleLoadProgress = useCallback((percent: number, label: string) => {
    setLoadPercent(percent);
    setLoadLabel(label);
  }, []);

  const handleReady = useCallback(() => {
    window.setTimeout(() => setShowLoader(false), 320);
  }, []);

  return (
    <div
      className="relative min-h-screen bg-[#05070A] text-[#F2F5F7]"
      data-chapter={activeChapter}
    >
      <ExperienceLoader
        visible={showLoader}
        progress={loadPercent}
        label={loadLabel}
        onDismiss={() => setShowLoader(false)}
      />

      <ExperienceCanvas
        runwaySelector="#experience-runway"
        revenueAnnual={calcResult.annualRevenue}
        onScrollProgress={handleScrollProgress}
        onLoadProgress={handleLoadProgress}
        onReady={handleReady}
      />

      <Header />

      <main>
        <ExperienceActs calcInputs={calcInputs} onCalcChange={setCalcInputs} />
        <EditorialBand />
      </main>

      <ChapterRail
        activeChapter={activeChapter}
        visible={inRunway}
        progress={scrollProgress}
      />
    </div>
  );
}
