import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Clock,
  Sparkles,
  CalendarClock,
  Coffee,
  Lightbulb,
  BookOpen,
  Info,
  CheckCircle2,
  Brain,
  AlertCircle,
} from 'lucide-react';

import {
  DEMO_SCENARIOS,
  SLEEP_PATTERN_EXPLANATIONS,
  IMPROVEMENT_TIPS,
  UNDERSTANDING_GUIDE_STEPS,
} from '../components/insights/insightsData';

import {
  WeeklyDurationChart,
  QualityStressTrendChart,
  SleepArchitectureAndHabits,
} from '../components/insights/InsightsCharts';

const formatAssessmentValue = (value, suffix = '') => {
  if (value === undefined || value === null || value === '') {
    return 'Not provided';
  }

  if (Array.isArray(value)) {
    return value.length ? value.join(', ') : 'Not provided';
  }

  return `${String(value)}${suffix}`;
};

export default function InsightsPage({ onStartAssessment, onViewContact }) {
  const [activeScenarioKey, setActiveScenarioKey] = useState('balanced');

  // Read the latest assessment saved by AssessmentPage.
  const [assessmentData] = useState(() => {
    try {
      const saved = localStorage.getItem('sleepwise_assessment');
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Could not read saved sleep assessment:', error);
      return null;
    }
  });

  const scenario = DEMO_SCENARIOS[activeScenarioKey];
  const { summary } = scenario;

  const summaryCards = assessmentData
    ? [
        {
          id: 'duration',
          label: 'Your Sleep Duration',
          value: formatAssessmentValue(
            assessmentData.sleepDuration,
            ' hours'
          ),
          badge:
            Number(assessmentData.sleepDuration) < 7
              ? 'Below 7h target'
              : '7h+ target met',
          note: 'Based on your submitted sleep duration.',
          icon: Clock,
        },
        {
          id: 'quality',
          label: 'Your Sleep Quality',
          value: formatAssessmentValue(
            assessmentData.sleepQuality,
            '/10'
          ),
          badge: 'Self-reported',
          note: 'Your own rating of sleep quality.',
          icon: Sparkles,
        },
        {
          id: 'consistency',
          label: 'Bedtime Consistency',
          value: formatAssessmentValue(
            assessmentData.bedtimeConsistency
          ),
          badge: 'Your response',
          note: `Usual bedtime: ${formatAssessmentValue(
            assessmentData.bedtime
          )}`,
          icon: CalendarClock,
        },
        {
          id: 'caffeine-stress',
          label: 'Caffeine & Stress',
          value: `${formatAssessmentValue(
            assessmentData.stressLevel
          )}/10 stress`,
          badge: 'Self-reported',
          note: `Caffeine: ${formatAssessmentValue(
            assessmentData.caffeineCups
          )} cups`,
          icon: Coffee,
        },
      ]
    : [
        {
          id: 'duration',
          label: 'Avg. Sleep Duration',
          value: summary.avgDuration,
          badge: summary.durationDelta,
          note: summary.durationNote,
          icon: Clock,
        },
        {
          id: 'quality',
          label: 'Sleep Quality Score',
          value: summary.qualityScore,
          badge: summary.qualityStatus,
          note: summary.qualityNote,
          icon: Sparkles,
        },
        {
          id: 'consistency',
          label: 'Bedtime Consistency',
          value: summary.consistencyDrift,
          badge: summary.consistencyStatus,
          note: summary.consistencyNote,
          icon: CalendarClock,
        },
        {
          id: 'caffeine-stress',
          label: 'Caffeine & Stress Load',
          value: summary.caffeineStress,
          badge: 'Habit Signal',
          note: summary.caffeineNote,
          icon: Coffee,
        },
      ];

  return (
    <main className="relative overflow-hidden py-8 sm:py-12 lg:py-14">
      {/* Subtle Organic Curve Accent matching Homepage */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full max-w-4xl pointer-events-none opacity-70">
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover transform translate-x-24 -translate-y-16"
        >
          <path
            d="M300 50C480 -20 620 40 700 120C790 210 820 340 760 460C700 580 550 620 420 590C280 560 160 480 120 360C80 230 130 110 300 50Z"
            fill="url(#insights-organic-gradient)"
            opacity="0.35"
          />
          <defs>
            <linearGradient
              id="insights-organic-gradient"
              x1="100"
              y1="50"
              x2="750"
              y2="600"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D5EFE2" />
              <stop offset="0.6" stopColor="#EAF5EF" />
              <stop offset="1" stopColor="#F5FAF7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs sm:text-sm font-semibold tracking-wide">
              <BarChart3 className="w-4 h-4" />
              <span>Sleep Pattern Insights</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Understand Your{' '}
              <span className="text-brand-800">Sleep Trends</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore how sleep duration, bedtime consistency, academic
              stress, and lifestyle habits interact across a typical
              university week.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartAssessment}
            className="self-start lg:self-auto inline-flex items-center gap-2.5 bg-brand-800 hover:bg-brand-900 text-white font-semibold text-sm px-6 py-3 rounded-full shadow-pill hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <span>Take Sleep Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
                {/* Personal Assessment Results */}
        <section className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Your Assessment
              </span>

              <h2 className="text-xl font-extrabold text-gray-900">
                Your Sleep Profile
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                These details come from the answers you submitted in the
                Assessment page.
              </p>
            </div>

            {assessmentData && (
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-100">
                Assessment saved
              </span>
            )}
          </div>

          {assessmentData ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Sleep Duration
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.sleepDuration, ' hours')}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Sleep Quality
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.sleepQuality, '/10')}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Stress Level
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.stressLevel, '/10')}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Bedtime
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.bedtime)}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Bedtime Consistency
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.bedtimeConsistency)}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Daily Caffeine
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.caffeineCups)}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Last Caffeine
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.lastCaffeineTime)}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Physical Activity
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.physicalActivity)}
                </p>
              </div>

              <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Daytime Sleepiness
                </p>
                <p className="text-lg font-bold text-gray-900 mt-1">
                  {formatAssessmentValue(assessmentData.daytimeSleepiness)}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-sage-50/70 border border-emerald-100 p-5">
              <p className="text-sm text-gray-700">
                You have not submitted an assessment on this browser yet.
                Complete the Sleep Assessment to see your personal answers here.
              </p>

              <button
                type="button"
                onClick={onStartAssessment}
                className="mt-4 inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition"
              >
                <span>Start Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>

        {/* SVM Prediction Results */}
        {assessmentData && (
          <section className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
                <Brain className="w-6 h-6" />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  Your AI Sleep Result
                </h2>
                <p className="text-xs text-gray-500">
                  Powered by the SleepWise AI Support Vector Machine
                </p>
              </div>
            </div>

            {assessmentData.prediction?.sleep_disorder ? (
              <>
                <div className="rounded-2xl bg-[#EAF5EF] border border-[#D1EADB] p-5">
                  <p className="text-xs font-semibold text-brand-800 uppercase tracking-wide">
                    Predicted Result
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
                    {assessmentData.prediction.sleep_disorder}
                  </h3>

                  <p className="text-sm text-gray-600 mt-2">
                    This result was generated from your submitted assessment.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-emerald-100 p-4">
                    <p className="text-xs text-gray-500">
                      Prediction Algorithm
                    </p>
                    <p className="text-sm font-bold text-gray-900 mt-1">
                      {assessmentData.prediction.model || 'SVM'}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-100 p-4">
                    <p className="text-xs text-gray-500">
                      Model Test Accuracy
                    </p>
                    <p className="text-sm font-bold text-gray-900 mt-1">
                      43.55%
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-sage-50 border border-emerald-100 p-4">
                <p className="text-sm text-gray-700">
                  No prediction result is available for this assessment.
                  Please complete the assessment to generate an AI prediction.
                </p>
              </div>
            )}
          </section>
        )}
                {/* Sample Data Disclaimer and Scenario Selector */}
        <div className="bg-white rounded-3xl border border-emerald-200/80 shadow-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF5EF] text-brand-800 flex items-center justify-center shrink-0">
                <Info className="w-5 h-5" />
              </div>

              <div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {Object.values(DEMO_SCENARIOS).map((item) => {
              const isSelected = item.id === activeScenarioKey;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveScenarioKey(item.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                    isSelected
                      ? 'bg-brand-800 border-brand-800 text-white shadow-sm'
                      : 'bg-sage-50/70 border-emerald-100 text-gray-700 hover:border-brand-400 hover:text-brand-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <span className="text-xs text-gray-500 sm:ml-2">
              {scenario.description}
            </span>
          </div>
        </div>

        {/* Summary Metric Cards */}
        <section aria-label="Sleep summary metrics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {summaryCards.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white rounded-2xl p-6 border border-emerald-100/80 shadow-card hover:shadow-card-hover hover:border-emerald-200 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#EAF5EF] text-brand-800">
                      {card.badge}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {card.label}
                  </p>

                  <p className="text-2xl font-extrabold text-gray-900 mt-1">
                    {card.value}
                  </p>

                  <p className="text-xs text-gray-500 mt-1.5">
                    {card.note}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Primary Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeeklyDurationChart weeklyData={scenario.weeklyData} />
          <QualityStressTrendChart weeklyData={scenario.weeklyData} />
        </section>

        {/* Personal Lifestyle & Habit Breakdown */}
        <section className="space-y-4">
          {assessmentData ? (
            <>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
                  <Coffee className="w-3.5 h-3.5" />
                  Your Lifestyle
                </span>

                <h2 className="text-2xl font-extrabold text-gray-900">
                  Your Sleep-Related Habits
                </h2>

                <p className="text-sm text-gray-600 mt-1">
                  A summary of the lifestyle habits you reported in your assessment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: 'Pre-Sleep Screen Time',
                    value: assessmentData.preSleepScreenTime,
                  },
                  {
                    label: 'Weekly Physical Activity',
                    value: assessmentData.physicalActivity,
                  },
                  {
                    label: 'Late-Night Studying',
                    value: assessmentData.lateNightStudy,
                  },
                  {
                    label: 'Time to Fall Asleep',
                    value: assessmentData.sleepLatency,
                  },
                  {
                    label: 'Daytime Naps',
                    value: assessmentData.daytimeNaps,
                  },
                  {
                    label: 'Last Caffeine Timing',
                    value: assessmentData.lastCaffeineTime,
                  },
                  {
                    label: 'Daytime Sleepiness',
                    value: assessmentData.daytimeSleepiness,
                  },
                  {
                    label: 'Reported Symptoms',
                    value: assessmentData.symptoms,
                  },
                ].map((habit) => (
                  <div
                    key={habit.label}
                    className="bg-white rounded-2xl border border-emerald-100/80 shadow-card p-5"
                  >
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      {habit.label}
                    </p>

                    <p className="text-base font-bold text-gray-900 mt-2 break-words">
                      {formatAssessmentValue(habit.value)}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <SleepArchitectureAndHabits
              sleepComposition={scenario.sleepComposition}
              habitMetrics={scenario.habitMetrics}
            />
          )}
        </section>

        {/* Sleep Science Explanations */}
        <section className="space-y-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Sleep Science Explained</span>
            </span>

            <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              What Shapes University Sleep Patterns
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SLEEP_PATTERN_EXPLANATIONS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold text-brand-800 bg-brand-50 border border-emerald-100 px-3 py-1 rounded-full mb-3">
                    {item.tag}
                  </span>

                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Sleep Improvement Tips */}
        <section className="space-y-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Actionable Habits</span>
            </span>

            <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              Practical Sleep Improvement Tips
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IMPROVEMENT_TIPS.map((tip) => (
              <div
                key={tip.id}
                className="bg-white rounded-2xl border border-emerald-100/80 shadow-card hover:shadow-card-hover transition-all p-6"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>

                  <span className="text-[11px] font-semibold text-brand-700 bg-sage-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    {tip.impact}
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 mb-1.5">
                  {tip.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Understanding Your Sleep Insights */}
        <section className="bg-gradient-to-br from-brand-800 to-brand-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-card">
          <div className="max-w-3xl mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-xs font-semibold mb-3">
              Reading Your Dashboard
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              How to Understand Your Sleep Insights
            </h2>

            <p className="text-sm sm:text-base text-emerald-100/90 mt-2 leading-relaxed">
              Use these principles to understand your sleep patterns and
              lifestyle habits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {UNDERSTANDING_GUIDE_STEPS.map((guide) => (
              <div
                key={guide.step}
                className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-sm"
              >
                <span className="text-xs font-extrabold text-emerald-300 tracking-wider">
                  STEP {guide.step}
                </span>

                <h3 className="text-base font-bold text-white mt-1.5 mb-2">
                  {guide.title}
                </h3>

                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                  {guide.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-emerald-100/80">
              Educational awareness tool for university students.
              Not intended as a medical diagnosis.
            </p>

            <button
              type="button"
              onClick={onStartAssessment}
              className="inline-flex items-center gap-2 bg-white text-brand-900 hover:bg-emerald-50 font-semibold text-sm px-6 py-2.5 rounded-full shadow-sm transition"
            >
              <span>Start Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
{/* Contact Us Navigation */}
<div className="flex justify-center pt-2 pb-4">
  <button
    type="button"
    onClick={onViewContact}
    className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white font-semibold text-sm px-7 py-3 rounded-full shadow-pill transition-all duration-200"
  >
    <span>Contact Us</span>
    <ArrowRight className="w-4 h-4" />
  </button>
</div>
      </div>
    </main>
  );
}