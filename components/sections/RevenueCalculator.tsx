'use client';

import { useMemo } from 'react';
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

export function RevenueCalculator({ inputs, onChange }: RevenueCalculatorProps) {
  const result = useMemo(() => calculateMissedRevenue(inputs), [inputs]);

  const valuePct =
    ((inputs.customerValue - CALCULATOR_BOUNDS.customerValue.min) /
      (CALCULATOR_BOUNDS.customerValue.max - CALCULATOR_BOUNDS.customerValue.min)) *
    100;
  const leadsPct =
    ((inputs.monthlyLeads - CALCULATOR_BOUNDS.monthlyLeads.min) /
      (CALCULATOR_BOUNDS.monthlyLeads.max - CALCULATOR_BOUNDS.monthlyLeads.min)) *
    100;
  const closePct =
    ((inputs.closeRatePercent - CALCULATOR_BOUNDS.closeRatePercent.min) /
      (CALCULATOR_BOUNDS.closeRatePercent.max - CALCULATOR_BOUNDS.closeRatePercent.min)) *
    100;

  return (
    <div
      id="calculator-panel"
      className="w-full max-w-[560px] px-6 text-center text-[#10161C] md:px-0"
    >
      <p className="font-mono-tech text-[10px] font-medium tracking-[0.3em] text-[#FF6A1F]">
        FREE—TOOL
      </p>
      <h2 className="font-display mx-auto mt-2 max-w-[320px] text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#10161C] md:text-[26px]">
        How much revenue are missed leads costing you?
      </h2>
      <p className="mx-auto mt-3 max-w-[350px] text-[14px] leading-[1.65] text-[#1A2129]">
        Set your own three numbers to see what a month of qualified leads would be
        worth to your business.
      </p>

      <div className="mt-5 space-y-4">
        {/* Slider 1: Customer Value */}
        <div>
          <div className="flex flex-col items-center gap-0.5">
            <label
              htmlFor="calc-customer-value"
              className="text-[13px] text-[#10161C]"
            >
              What’s a new customer worth to you?
            </label>
            <output
              htmlFor="calc-customer-value"
              data-testid="calc-value-output"
              className="font-display text-[20px] font-bold tabular-nums text-[#10161C]"
            >
              {formatZar(inputs.customerValue)}
            </output>
          </div>
          <div
            className="mt-3 flex h-4 items-center"
            style={{
              backgroundImage: `linear-gradient(to right, #FF6A1F 0%, #FF6A1F ${valuePct}%, rgba(16,22,28,0.18) ${valuePct}%, rgba(16,22,28,0.18) 100%)`,
              backgroundSize: '100% 2px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          >
            <input
              id="calc-customer-value"
              type="range"
              min={CALCULATOR_BOUNDS.customerValue.min}
              max={CALCULATOR_BOUNDS.customerValue.max}
              step={CALCULATOR_BOUNDS.customerValue.step}
              value={inputs.customerValue}
              onChange={(e) =>
                onChange({ ...inputs, customerValue: Number(e.target.value) })
              }
              className="px-slider"
            />
          </div>
          <div className="font-mono-tech mt-1 flex justify-between text-[11px] tabular-nums text-[#4E5A65]">
            <span>R250</span>
            <span>R20,000+</span>
          </div>
        </div>

        {/* Slider 2: Monthly Leads */}
        <div>
          <div className="flex flex-col items-center gap-0.5">
            <label
              htmlFor="calc-monthly-leads"
              className="text-[13px] text-[#10161C]"
            >
              How many qualified leads a month?
            </label>
            <output
              htmlFor="calc-monthly-leads"
              data-testid="calc-leads-output"
              className="font-display text-[20px] font-bold tabular-nums text-[#10161C]"
            >
              {inputs.monthlyLeads}
            </output>
          </div>
          <div
            className="mt-3 flex h-4 items-center"
            style={{
              backgroundImage: `linear-gradient(to right, #FF6A1F 0%, #FF6A1F ${leadsPct}%, rgba(16,22,28,0.18) ${leadsPct}%, rgba(16,22,28,0.18) 100%)`,
              backgroundSize: '100% 2px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          >
            <input
              id="calc-monthly-leads"
              type="range"
              min={CALCULATOR_BOUNDS.monthlyLeads.min}
              max={CALCULATOR_BOUNDS.monthlyLeads.max}
              step={CALCULATOR_BOUNDS.monthlyLeads.step}
              value={inputs.monthlyLeads}
              onChange={(e) =>
                onChange({ ...inputs, monthlyLeads: Number(e.target.value) })
              }
              className="px-slider"
            />
          </div>
          <div className="font-mono-tech mt-1 flex justify-between text-[11px] tabular-nums text-[#4E5A65]">
            <span>5</span>
            <span>100</span>
          </div>
        </div>

        {/* Slider 3: Close Rate */}
        <div>
          <div className="flex flex-col items-center gap-0.5">
            <label
              htmlFor="calc-close-rate"
              className="text-[13px] text-[#10161C]"
            >
              What share of those do you close?
            </label>
            <output
              htmlFor="calc-close-rate"
              data-testid="calc-close-output"
              className="font-display text-[20px] font-bold tabular-nums text-[#10161C]"
            >
              {inputs.closeRatePercent}%
            </output>
          </div>
          <div
            className="mt-3 flex h-4 items-center"
            style={{
              backgroundImage: `linear-gradient(to right, #FF6A1F 0%, #FF6A1F ${closePct}%, rgba(16,22,28,0.18) ${closePct}%, rgba(16,22,28,0.18) 100%)`,
              backgroundSize: '100% 2px',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          >
            <input
              id="calc-close-rate"
              type="range"
              min={CALCULATOR_BOUNDS.closeRatePercent.min}
              max={CALCULATOR_BOUNDS.closeRatePercent.max}
              step={CALCULATOR_BOUNDS.closeRatePercent.step}
              value={inputs.closeRatePercent}
              onChange={(e) =>
                onChange({ ...inputs, closeRatePercent: Number(e.target.value) })
              }
              className="px-slider"
            />
          </div>
          <div className="font-mono-tech mt-1 flex justify-between text-[11px] tabular-nums text-[#4E5A65]">
            <span>1%</span>
            <span>50%</span>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-[rgba(16,22,28,0.14)] pt-5">
        <p className="font-display flex items-baseline justify-center gap-1.5 text-[40px] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#10161C] md:text-[48px]">
          <span data-testid="calc-annual-output">{formatZar(result.annualRevenue)}</span>
          <span className="font-sans text-base font-normal text-[#4E5A65]">/year</span>
        </p>
        <p className="mt-1.5 text-sm text-[#3A454F]">
          in revenue at the numbers you entered
        </p>
        <p
          data-testid="calc-monthly-output"
          className="font-mono-tech mt-1.5 text-[12px] tracking-[0.1em] tabular-nums text-[#FF6A1F]"
        >
          {formatZar(result.monthlyRevenue)}/mo · {formatCustomers(result.monthlyNewCustomers)} new customers/mo
        </p>
      </div>

      <p className="font-mono-tech mt-4 text-[10px] leading-[1.7] text-[#3A454F]">
        This is arithmetic on the three numbers you set above (customer value × leads ×
        close rate), not a projection of what we would deliver. If you don’t know your close rate yet, that’s
        the first thing worth measuring. See{' '}
        <a href="#blog" className="underline">how to count your enquiries</a> for realistic starting
        inputs.
      </p>

      <div className="mt-4">
        <a
          href="#final-cta"
          className="font-mono-tech inline-flex items-center gap-2 border-b border-[#FF6A1F] pb-0.5 text-[12px] tracking-[0.1em] text-[#FF6A1F] hover:text-[#10161C]"
        >
          Talk through your numbers →
        </a>
      </div>
    </div>
  );
}
