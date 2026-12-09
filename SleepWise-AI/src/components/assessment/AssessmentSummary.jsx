
import React from 'react';
import {
  CheckCircle2,
  Edit3,
  RotateCcw,
  Home,
  Moon,
  Coffee,
  Activity,
} from 'lucide-react';

import {
  CONSISTENCY_OPTIONS,
  LATENCY_OPTIONS,
  NAP_OPTIONS,
  CAFFEINE_CUPS_OPTIONS,
  LAST_CAFFEINE_OPTIONS,
  SCREEN_TIME_OPTIONS,
  ACTIVITY_OPTIONS,
  LATE_STUDY_OPTIONS,
  SLEEPINESS_OPTIONS,
  SYMPTOM_OPTIONS,
  getOptionLabel,
} from './assessmentConfig';

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-emerald-50 last:border-b-0">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs sm:text-sm font-semibold text-gray-900 text-right">
        {value}
      </span>
    </div>
  );
}

export default function AssessmentSummary({
  formData,
  onEdit,
  onReset,
  onReturnHome,
  predictionResult,
}) {
  const selectedSymptomLabels = (formData.symptoms || []).map(
    (val) => getOptionLabel(SYMPTOM_OPTIONS, val)
  );

  const predictionLabel =
    predictionResult?.sleep_disorder || 'Prediction unavailable';

  return (
    <div className="space-y-6">

      {/* Completion Banner */}
      <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Assessment Profile Captured</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Your Sleep Assessment Summary
            </h2>

            <p className="text-sm sm:text-base text-gray-600 max-w-2xl leading-relaxed">
              Thank you for completing all four sections. Your
              lifestyle, sleep schedule, and symptom profile are
              displayed below, together with your AI-generated
              sleep prediction.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-2 bg-white hover:bg-brand-50 text-gray-700 hover:text-brand-800 border border-emerald-200/90 font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm transition"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Responses</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-pill transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Start Over</span>
            </button>
          </div>

        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Sleep Schedule */}
        <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
              <Moon className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900">
                Sleep Schedule
              </h3>
              <p className="text-xs text-gray-500">
                Duration, timing & consistency
              </p>
            </div>
          </div>

          <SummaryRow
            label="Average Duration"
            value={`${formData.sleepDuration} hours / night`}
          />

          <SummaryRow
            label="Model Sleep Duration"
            value={formData.modelSleepDuration || 'Not provided'}
          />

          <SummaryRow
            label="Bedtime → Wake Time"
            value={`${formData.bedtime} → ${formData.wakeTime}`}
          />

          <SummaryRow
            label="Consistency"
            value={getOptionLabel(
              CONSISTENCY_OPTIONS,
              formData.bedtimeConsistency
            )}
          />

          <SummaryRow
            label="Time to Fall Asleep"
            value={getOptionLabel(
              LATENCY_OPTIONS,
              formData.sleepLatency
            )}
          />

          <SummaryRow
            label="Daytime Naps"
            value={getOptionLabel(
              NAP_OPTIONS,
              formData.daytimeNaps
            )}
          />
        </div>

        {/* Lifestyle */}
        <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900">
                Lifestyle & Habits
              </h3>
              <p className="text-xs text-gray-500">
                Stimulants, screens & activity
              </p>
            </div>
          </div>

          <SummaryRow
            label="Daily Caffeine"
            value={getOptionLabel(
              CAFFEINE_CUPS_OPTIONS,
              formData.caffeineCups
            )}
          />

          <SummaryRow
            label="Last Caffeine Timing"
            value={getOptionLabel(
              LAST_CAFFEINE_OPTIONS,
              formData.lastCaffeineTime
            )}
          />

          <SummaryRow
            label="Pre-Sleep Screen Time"
            value={getOptionLabel(
              SCREEN_TIME_OPTIONS,
              formData.preSleepScreenTime
            )}
          />

          <SummaryRow
            label="Physical Activity"
            value={getOptionLabel(
              ACTIVITY_OPTIONS,
              formData.physicalActivity
            )}
          />

          <SummaryRow
            label="Physical Activity Level (Model)"
            value={formData.physicalActivityLevel ?? 'Not provided'}
          />

          <SummaryRow
            label="BMI Category"
            value={formData.bmiCategory || 'Not provided'}
          />

          <SummaryRow
            label="Daily Steps Category"
            value={formData.dailyStepsCategory || 'Not provided'}
          />

          <SummaryRow
            label="Late-Night Studying"
            value={getOptionLabel(
              LATE_STUDY_OPTIONS,
              formData.lateNightStudy
            )}
          />
        </div>

        {/* Stress & Symptoms */}
        <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 lg:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900">
                Stress & Health Indicators
              </h3>
              <p className="text-xs text-gray-500">
                Stress, blood pressure & symptoms
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <SummaryRow
              label="Academic Stress Level"
              value={`${formData.stressLevel} / 10`}
            />

            <SummaryRow
              label="Model Stress Level"
              value={formData.modelStressLevel || 'Not provided'}
            />

            <SummaryRow
              label="Subjective Sleep Quality"
              value={`${formData.sleepQuality} / 10`}
            />

            <SummaryRow
              label="Daytime Sleepiness"
              value={getOptionLabel(
                SLEEPINESS_OPTIONS,
                formData.daytimeSleepiness
              )}
            />

            <SummaryRow
              label="Systolic Blood Pressure"
              value={`${formData.systolicBP} mmHg`}
            />

            <SummaryRow
              label="Diastolic Blood Pressure"
              value={`${formData.diastolicBP} mmHg`}
            />

            <SummaryRow
              label="Heart Rate"
              value={`${formData.heartRate} bpm`}
            />
          </div>

          <div className="pt-3">
            <p className="text-xs text-gray-500 mb-2">
              Reported Symptoms
            </p>

            <div className="flex flex-wrap gap-1.5">
              {selectedSymptomLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Prediction Result */}
      <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6">
        <h3 className="text-base font-bold text-gray-900 mb-2">
          Sleep Prediction Result
        </h3>
        <p className="text-sm text-gray-600">
          {predictionLabel}
        </p>
      </div>

      {/* Return Home */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-brand-900 px-5 py-2.5 rounded-full hover:bg-[#EAF5EF] transition"
        >
          <Home className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>
      </div>

    </div>
  );
}
