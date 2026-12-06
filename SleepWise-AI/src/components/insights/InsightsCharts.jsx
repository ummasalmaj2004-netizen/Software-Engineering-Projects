import React, { useState } from 'react';

export function WeeklyDurationChart({ weeklyData }) {
  const [selectedIndex, setSelectedIndex] = useState(5); // Default highlight Saturday for interesting contrast
  const maxHours = 10;
  const activeDay = weeklyData[selectedIndex] || weeklyData[0];

  // Recommended 7h–9h target band percentages from bottom
  const bandBottomPct = (7 / maxHours) * 100;
  const bandHeightPct = (2 / maxHours) * 100;

  return (
    <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF5EF] text-brand-800 text-[11px] font-semibold mb-1.5">
              Weekly Duration (Sample)
            </span>
            <h3 className="text-lg font-bold text-gray-900">
              Nightly Sleep Hours vs. Student Target
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Click or hover any day to inspect sleep duration and schedule timing.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-brand-800" />
              7h+ Target Met
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-brand-300" />
              Below 7h
            </span>
          </div>
        </div>

        {/* Chart Area */}
        <div className="relative h-56 pt-4 pb-2 pl-8 pr-2">
          {/* Y-Axis grid lines */}
          {[10, 8, 6, 4, 2, 0].map((tick) => (
            <div
              key={tick}
              className="absolute left-0 right-2 flex items-center pointer-events-none"
              style={{ bottom: `${(tick / maxHours) * 100}%` }}
            >
              <span className="w-7 text-[10px] font-medium text-gray-400 text-right pr-2">
                {tick}h
              </span>
              <div className="flex-1 border-b border-dashed border-emerald-100" />
            </div>
          ))}

          {/* Recommended 7-9h Target Band */}
          <div
            className="absolute left-8 right-2 bg-brand-50/90 border-y border-emerald-200/80 pointer-events-none flex items-center justify-end pr-2"
            style={{
              bottom: `${bandBottomPct}%`,
              height: `${bandHeightPct}%`,
            }}
          >
            <span className="text-[10px] font-semibold text-brand-700 bg-white/80 px-2 py-0.5 rounded-full border border-emerald-100">
              7–9h Recommended
            </span>
          </div>

          {/* Bars */}
          <div className="relative z-10 h-full flex items-end justify-between gap-2 sm:gap-4 pl-1">
            {weeklyData.map((item, idx) => {
              const heightPct = Math.min((item.hours / maxHours) * 100, 100);
              const meetsTarget = item.hours >= 7;
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className="flex-1 h-full flex flex-col justify-end items-center group focus:outline-none"
                  aria-label={`${item.day}: ${item.hours} hours`}
                >
                  <span
                    className={`text-[11px] font-bold mb-1.5 transition-opacity ${
                      isSelected ? 'text-brand-900 opacity-100' : 'text-gray-500 opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    {item.hours}h
                  </span>
                  <div
                    className={`w-full max-w-[38px] rounded-t-xl transition-all duration-300 ${
                      meetsTarget
                        ? isSelected
                          ? 'bg-brand-900 ring-2 ring-brand-300'
                          : 'bg-brand-800 hover:bg-brand-900'
                        : isSelected
                        ? 'bg-brand-500 ring-2 ring-brand-200'
                        : 'bg-brand-300 hover:bg-brand-400'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* X-Axis Labels */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 pl-9 pr-2 mt-2">
          {weeklyData.map((item, idx) => (
            <button
              key={item.day}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`flex-1 text-center text-xs font-semibold py-1 rounded-lg transition ${
                idx === selectedIndex
                  ? 'text-brand-800 bg-[#EAF5EF]'
                  : 'text-gray-500 hover:text-brand-800'
              }`}
            >
              {item.day}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Selected Day Detail Strip */}
      <div className="mt-5 pt-4 border-t border-emerald-100/70 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-900">{activeDay.day} Snapshot:</span>
          <span className="text-gray-600">
            {activeDay.bedtime} → {activeDay.wake}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-sage-50 border border-emerald-100 font-semibold text-brand-800">
            Duration: {activeDay.hours} hrs
          </span>
          <span className="px-2.5 py-1 rounded-full bg-sage-50 border border-emerald-100 font-semibold text-gray-700">
            Quality: {activeDay.quality}/10
          </span>
        </div>
      </div>
    </div>
  );
}

export function QualityStressTrendChart({ weeklyData }) {
  const width = 460;
  const height = 210;
  const padLeft = 34;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const getX = (index) =>
    padLeft + (index / Math.max(weeklyData.length - 1, 1)) * innerW;
  const getY = (val) => padTop + ((10 - val) / 10) * innerH;

  const qualityPoints = weeklyData.map((d, i) => `${getX(i)},${getY(d.quality)}`).join(' ');
  const stressPoints = weeklyData.map((d, i) => `${getX(i)},${getY(d.stress)}`).join(' ');

  const qualityArea = `${padLeft},${padTop + innerH} ${qualityPoints} ${getX(weeklyData.length - 1)},${padTop + innerH}`;

  return (
    <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF5EF] text-brand-800 text-[11px] font-semibold mb-1.5">
              Quality vs. Stress (Sample)
            </span>
            <h3 className="text-lg font-bold text-gray-900">
              Sleep Quality & Academic Stress Trend
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Illustrates how higher daily stress often mirrors lower perceived sleep quality.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-600">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-800" />
              Sleep Quality
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Stress Level
            </span>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto"
            role="img"
            aria-label="Weekly sleep quality and academic stress trend line chart"
          >
            <defs>
              <linearGradient id="quality-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b8b64" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#1b8b64" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[0, 2.5, 5, 7.5, 10].map((val) => {
              const y = getY(val);
              return (
                <g key={val}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke="#e1f7eb"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="10"
                    fill="#94a3b8"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Area under quality curve */}
            <polygon points={qualityArea} fill="url(#quality-area-grad)" />

            {/* Stress line */}
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeDasharray="5 4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={stressPoints}
            />

            {/* Quality line */}
            <polyline
              fill="none"
              stroke="#0d5c46"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={qualityPoints}
            />

            {/* Data points & day labels */}
            {weeklyData.map((d, i) => {
              const cx = getX(i);
              return (
                <g key={d.day}>
                  <circle cx={cx} cy={getY(d.stress)} r="3.8" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.2" />
                  <circle cx={cx} cy={getY(d.quality)} r="4.5" fill="#0d5c46" stroke="#ffffff" strokeWidth="2" />
                  <text
                    x={cx}
                    y={height - 8}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#64748b"
                  >
                    {d.day}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-emerald-100/70 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
        <span>Scale: 1 (Lowest) to 10 (Highest)</span>
        <span className="font-semibold text-brand-800">
          Pattern Note: Lower evening stress aligns with steadier sleep scores
        </span>
      </div>
    </div>
  );
}

export function SleepArchitectureAndHabits({ sleepComposition, habitMetrics }) {
  // Build SVG donut segments
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sleep Stage Composition Card */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF5EF] text-brand-800 text-[11px] font-semibold mb-1.5">
          Estimated Composition (Sample)
        </span>
        <h3 className="text-lg font-bold text-gray-900">
          Typical Nightly Sleep Breakdown
        </h3>
        <p className="text-xs text-gray-500 mt-0.5 mb-5">
          Illustrative distribution across restorative deep, REM, and light sleep stages.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-36 h-36 shrink-0">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
              {sleepComposition.map((segment) => {
                const dashLength = (segment.percent / 100) * circumference;
                const dashOffset = -((cumulativePercent / 100) * circumference);
                cumulativePercent += segment.percent;
                return (
                  <circle
                    key={segment.label}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke={segment.color}
                    strokeWidth="18"
                    strokeDasharray={`${dashLength} ${circumference}`}
                    strokeDashoffset={dashOffset}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-lg font-extrabold text-gray-900 leading-none">
                {sleepComposition[0].percent + sleepComposition[1].percent}%
              </span>
              <span className="text-[10px] font-semibold text-brand-700 mt-1">
                Deep + REM
              </span>
            </div>
          </div>

          <div className="w-full space-y-2.5">
            {sleepComposition.map((segment) => (
              <div key={segment.label} className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: segment.color }}
                  />
                  <span className="text-gray-700 font-medium truncate">{segment.label}</span>
                </div>
                <span className="font-bold text-gray-900 shrink-0">{segment.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sleep Habit Summaries Card */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF5EF] text-brand-800 text-[11px] font-semibold mb-1.5">
          Habit Summary (Sample)
        </span>
        <h3 className="text-lg font-bold text-gray-900">
          Key Student Lifestyle Factors
        </h3>
        <p className="text-xs text-gray-500 mt-0.5 mb-5">
          Higher scores indicate stronger alignment with healthy student sleep hygiene.
        </p>

        <div className="space-y-4">
          {habitMetrics.map((habit) => (
            <div key={habit.label} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-gray-900">{habit.label}</span>
                <span className="text-xs font-extrabold text-brand-800 px-2.5 py-0.5 rounded-full bg-[#EAF5EF]">
                  {habit.value}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-sage-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    habit.score >= 70
                      ? 'bg-brand-800'
                      : habit.score >= 50
                      ? 'bg-brand-500'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${habit.score}%` }}
                />
              </div>
              <p className="text-xs text-gray-500">{habit.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
