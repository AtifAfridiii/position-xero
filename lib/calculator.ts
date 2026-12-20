export interface RevenueInputs {
  customerValue: number;
  monthlyLeads: number;
  closeRatePercent: number;
}

export interface RevenueResult {
  customerValue: number;
  monthlyLeads: number;
  closeRatePercent: number;
  monthlyNewCustomers: number;
  monthlyRevenue: number;
  annualRevenue: number;
}

export const CALCULATOR_BOUNDS = {
  customerValue: { min: 250, max: 20000, step: 250, defaultValue: 2500 },
  monthlyLeads: { min: 5, max: 100, step: 1, defaultValue: 30 },
  closeRatePercent: { min: 1, max: 50, step: 1, defaultValue: 15 },
} as const;

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateMissedRevenue(inputs: RevenueInputs): RevenueResult {
  const customerValue = clamp(
    inputs.customerValue,
    CALCULATOR_BOUNDS.customerValue.min,
    CALCULATOR_BOUNDS.customerValue.max,
  );
  const monthlyLeads = clamp(
    inputs.monthlyLeads,
    CALCULATOR_BOUNDS.monthlyLeads.min,
    CALCULATOR_BOUNDS.monthlyLeads.max,
  );
  const closeRatePercent = clamp(
    inputs.closeRatePercent,
    CALCULATOR_BOUNDS.closeRatePercent.min,
    CALCULATOR_BOUNDS.closeRatePercent.max,
  );

  const monthlyNewCustomers = Number(
    (monthlyLeads * (closeRatePercent / 100)).toFixed(2),
  );
  const monthlyRevenue = Math.round(
    customerValue * monthlyLeads * (closeRatePercent / 100),
  );
  const annualRevenue = monthlyRevenue * 12;

  return {
    customerValue,
    monthlyLeads,
    closeRatePercent,
    monthlyNewCustomers,
    monthlyRevenue,
    annualRevenue,
  };
}

export function formatZar(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `R${safe.toLocaleString('en-US')}`;
}

export function formatCustomers(count: number): string {
  if (!Number.isFinite(count)) return '0';
  return Number.isInteger(count) ? `${count}` : count.toFixed(1);
}
