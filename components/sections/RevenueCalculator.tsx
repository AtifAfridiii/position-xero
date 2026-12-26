'use client';

import type { CSSProperties } from 'react';
import {
  CALCULATOR_BOUNDS,
  calculateMissedRevenue,
  formatCustomers,
  formatZar,
  type RevenueInputs,
} from '@/lib/calculator';

interface RevenueCalculatorProps {
  inputs: RevenueInputs;
  onChange: (next: RevenueInputs) => void;
}

const FIELDS: {
  key: keyof RevenueInputs; id: string; testId: string; label: string; min: string; max: string; format: (n: number) => string;
}[] = [
  { key: 'customerValue', id: 'calc-customer-value', testId: 'calc-value-output', label: 'What’s a new customer worth to you?', min: 'R250', max: 'R20,000+', format: formatZar },
  { key: 'monthlyLeads', id: 'calc-monthly-leads', testId: 'calc-leads-output', label: 'How many qualified leads a month?', min: '5', max: '100', format: String },
  { key: 'closeRatePercent', id: 'calc-close-rate', testId: 'calc-close-output', label: 'What share of those do you close?', min: '1%', max: '50%', format: (n) => `${n}%` },
];

const bound = 'font-mono-tech row-start-2 text-[13px] tracking-[0.06em] tabular-nums text-[rgba(16,22,28,0.42)] leading-[normal] wide:row-start-4 wide:text-[9px] wide:tracking-[0.14em] flat:row-start-2 flat:text-[12px] flat:tracking-[0.04em]';

/** Spacing steps per layout: phone / default desktop / `mid` / `short` windows (measured, see lib/sceneProgress.ts for the clock).
    Short phones: `low` / `tiny`; phones on their side (`flat`) put the sliders and the result side by side. */
export function RevenueCalculator({ inputs, onChange }: RevenueCalculatorProps) {
  const result = calculateMissedRevenue(inputs);

  return (
    <div
      id="calculator-panel"
      className="absolute inset-x-[6vw] top-[calc(50%+20px)] mx-auto max-w-[560px] -translate-y-1/2 text-center text-[#10161C] wide:top-[calc(47.5%+63.7px)] low:top-[calc(50%+23px)] tiny:top-[calc(50%+31px)] flat:top-[calc(50%+27px)] flat:grid flat:max-w-[820px] flat:grid-cols-2 flat:items-center flat:gap-x-[clamp(24px,5vw,48px)]"
    >
      <div>
      <p className="font-mono-tech text-[13px] leading-[normal] tracking-[0.2em] text-[#FF6A1F] wide:text-[10px] wide:tracking-[0.28em]">
        FREE TOOL
      </p>
      <h2 className="font-display text-balance mt-[7px] text-[19px] font-bold leading-[1.1] tracking-[-0.02em] wide:mt-[15px] wide:text-[min(2.8vw,36px)] mid:mt-[10px] mid:text-[26px] short:text-[min(2.2vw,26px)] tiny:mt-[4px] tiny:text-[18px] flat:mt-[4px] flat:text-[18px]">
        How much revenue are missed leads costing you?
      </h2>
      <p className="mx-auto mt-[6px] max-w-[396px] text-[13px] leading-[19.5px] text-[#46525C] wide:mt-[12px] wide:text-[14px] wide:leading-[23.1px] mid:mt-[10px] short:mt-[8px] short:text-[13px] short:leading-[20.8px] [@media(min-width:821px)_and_(max-height:740px)]:hidden tiny:hidden flat:hidden">
        Set your own three numbers to see what a month of qualified leads would
        be worth to your business.
      </p>

      <div className="mt-[10px] grid gap-[17px] wide:mt-[25px] wide:gap-[2.15svh] mid:mt-[14px] mid:gap-[12px] short:mt-[13px] low:gap-[13px] tiny:gap-[8px] flat:mt-[10px] flat:gap-[8px]">
        {FIELDS.map(({ key, id, testId, label, min, max, format }) => {
          const { min: lo, max: hi, step } = CALCULATOR_BOUNDS[key];
          return (
            <div key={key} className="grid grid-cols-[1fr_auto_1fr] items-baseline">
              <label htmlFor={id} className="col-span-3 text-[14px] leading-[normal] text-[#46525C] wide:text-[13px] short:text-[12px] flat:text-[13px]">
                {label}
              </label>
              <span aria-hidden="true" className={`${bound} text-left`}>{min}</span>
              <output
                htmlFor={id}
                data-testid={testId}
                className="font-display col-start-2 row-start-2 mt-[2px] text-[17px] font-bold leading-[normal] tracking-[-0.02em] tabular-nums wide:mt-[5px] wide:text-[clamp(20px,2.2vw,28px)] mid:mt-[3px] mid:text-[22px] short:mt-[4px] short:text-[min(1.8vw,20px)] flat:mt-[1px] flat:text-[16px]"
              >
                {format(inputs[key])}
              </output>
              <span aria-hidden="true" className={`${bound} col-start-3 text-right`}>{max}</span>
              <input
                id={id}
                type="range"
                min={lo}
                max={hi}
                step={step}
                value={inputs[key]}
                onChange={(e) => onChange({ ...inputs, [key]: Number(e.target.value) })}
                className="px-slider col-span-3 row-start-3 mt-[6px] wide:mt-[10px] mid:mb-[4.6px] mid:mt-[9.4px] flat:mb-0 flat:mt-[3px]"
                style={{ '--p': (inputs[key] - lo) / (hi - lo) } as CSSProperties}
              />
            </div>
          );
        })}
      </div>

      </div>
      <div>
      <div className="mt-[16px] border-t border-[rgba(16,22,28,0.14)] pt-[10px] wide:mt-[2.6svh] wide:pt-[2.6svh] mid:mt-[25.8px] mid:pt-[21px] short:mt-[15px] short:pt-[15px] tiny:mt-[10px] tiny:pt-[8px] flat:mt-0 flat:border-t-0 flat:pt-0">
        <p className="font-display text-[30px] font-bold leading-none tracking-[-0.03em] tabular-nums wide:text-[min(5.4vw,64px)] mid:text-[48px] short:text-[min(3.6vw,42px)] flat:text-[30px]">
          <span data-testid="calc-annual-output">{formatZar(result.annualRevenue)}</span>{' '}
          <span className="text-[13px] font-normal tracking-normal text-[#46525C] [font-family:var(--font-sans-stack)] wide:text-[clamp(14px,1.32vw,19px)] short:text-[14px]">/year</span>
        </p>
        <p className="mt-[5px] text-[14px] leading-[normal] text-[#46525C] wide:mt-[9px] wide:text-[13px] mid:mt-[6px] short:text-[12px] flat:mt-[4px] flat:text-[13px]">
          in revenue at the numbers you entered
        </p>
        <p
          data-testid="calc-monthly-output"
          className="font-mono-tech mt-[4px] text-[13px] leading-[normal] tracking-[0.06em] tabular-nums text-[rgba(16,22,28,0.55)] wide:mt-[8px] wide:text-[11px] wide:tracking-[0.1em] short:text-[10px] flat:mt-[3px] flat:text-[12px] flat:tracking-[0.02em]"
        >
          <span className="text-[#FF6A1F]">{formatZar(result.monthlyRevenue)}</span>/mo ·{' '}
          <span className="text-[#FF6A1F]">{formatCustomers(result.monthlyNewCustomers)}</span> new customers/mo
        </p>
      </div>

      <p className="mt-[8px] text-[13px] leading-[18.85px] text-[rgba(16,22,28,0.48)] wide:mt-[15px] wide:[font-family:var(--font-mono-stack)] wide:text-[9px] wide:leading-[16.65px] wide:tracking-[0.1em] mid:mt-[18px] short:mt-[10px] short:text-[8px] short:leading-[14.4px] flat:mt-[8px] tiny:text-[12px] tiny:leading-[16px] flat:text-[11px] flat:leading-[15px] flat:tracking-normal flat:[font-family:inherit]">
        This is arithmetic on the three numbers you set above (customer value × leads ×
        close rate), not a projection of what we would deliver. If you don’t know your close
        rate yet, that’s the first thing worth measuring. See{' '}
        <a
          href="https://www.positionxero.com/blog/conversion-tracking-for-lead-generation"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          how to count your enquiries
        </a>{' '}
        for realistic starting inputs.
      </p>

      <a
        href="https://www.positionxero.com/contact"
        className="font-mono-tech mt-[10px] inline-block border-b border-[#FF6A1F] pb-[3px] text-[14px] leading-[normal] tracking-[0.08em] text-[#FF6A1F] hover:text-[#10161C] wide:mt-[18px] wide:text-[11px] wide:tracking-[0.14em] short:mt-[12px] tiny:mt-[6px] flat:mt-[8px] flat:text-[13px]"
      >
        Talk through your numbers →
      </a>
      </div>
    </div>
  );
}
