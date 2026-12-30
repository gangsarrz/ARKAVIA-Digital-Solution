'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useLocale } from '../layout/LocaleProvider';

const DATA = [
  {
    name: 'Orders',
    paid: 67,
    dp: 19,
    pending: 14,
  },
];

interface TooltipPayloadItem {
  name?: string;
  value?: number;
  dataKey?: string;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  const { t } = useLocale();
  if (!active || !payload?.length) return null;

  const labels: Record<string, string> = {
    paid: t.features.chartPaid,
    dp: t.features.chartDp,
    pending: t.features.chartPending,
  };

  return (
    <div
      className="rounded-xl px-3 py-2 text-xs font-medium shadow-lg border"
      style={{
        backgroundColor: 'var(--chart-tooltip-bg)',
        color: 'var(--chart-tooltip-fg)',
        borderColor: 'var(--chart-tooltip-border)',
      }}
    >
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 tabular-nums">
          <span>{labels[entry.dataKey || ''] || entry.name}</span>
          <span className="font-bold">{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Adaptive Stacked Horizontal Bar Chart using ZERO hardcoded hex colors.
 * All series, grid, axis, and tooltip tokens read directly from CSS variables
 * so Dark Mode flips series 2 to off-white (#F4F4F6) automatically.
 */
export function OrderOverviewChart() {
  const { t } = useLocale();

  return (
    <div className="w-full" data-testid="order-overview-chart">
      <div className="h-[34px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={DATA}
            layout="vertical"
            margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
            barSize={14}
          >
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis type="category" dataKey="name" hide />
            <Tooltip
              cursor={false}
              content={<CustomTooltip />}
            />
            <Bar
              dataKey="paid"
              stackId="a"
              fill="var(--chart-1)"
              radius={[99, 0, 0, 99]}
              isAnimationActive={false}
            />
            <Bar
              dataKey="dp"
              stackId="a"
              fill="var(--chart-2)"
              radius={[0, 0, 0, 0]}
              isAnimationActive={false}
            />
            <Bar
              dataKey="pending"
              stackId="a"
              fill="var(--chart-3)"
              radius={[0, 99, 99, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Adaptive Legend with explicit text & tabular numerals */}
      <div className="grid grid-cols-3 gap-3 mt-3 pt-1">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted-foreground)]">
            <span
              className="inline-block w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--chart-1)' }}
            />
            <span className="truncate">{t.features.chartPaid}</span>
          </div>
          <p className="font-display text-sm font-bold tabular-nums mt-0.5">67%</p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted-foreground)]">
            <span
              className="inline-block w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--chart-2)' }}
            />
            <span className="truncate">{t.features.chartDp}</span>
          </div>
          <p className="font-display text-sm font-bold tabular-nums mt-0.5">19%</p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted-foreground)]">
            <span
              className="inline-block w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--chart-3)' }}
            />
            <span className="truncate">{t.features.chartPending}</span>
          </div>
          <p className="font-display text-sm font-bold tabular-nums mt-0.5">14%</p>
        </div>
      </div>
    </div>
  );
}
