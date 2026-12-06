import React from 'react';
import { ShieldCheck, Sparkles, Clock, Coffee, Activity, CheckCircle2 } from 'lucide-react';
import {
  ASSESSMENT_STEPS,
  CONSISTENCY_OPTIONS,
  CAFFEINE_CUPS_OPTIONS,
  getOptionLabel,
} from './assessmentConfig';

export default function AssessmentSidebar({
  formData,
  completedSteps,
  currentStep,
}) {
  const completedCount = completedSteps.length;
  const symptomCount = (formData.symptoms || []).filter((s) => s !== 'none').length;

  return (
    <aside className="space-y-5">
      {/* Live Profile Snapshot */}
      <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Live Assessment Snapshot</span>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            {completedCount}/{ASSESSMENT_STEPS.length} done
          </span>
        </div>

        <h3 className="text-base font-bold text-gray-900 mb-1">
          Your Sleep Input Profile
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-5">
          Review key habits as you complete each step before generating your preview summary.
        </p>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-sage-50/80 border border-emerald-100/70">
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-600">
              <Clock className="w-4 h-4 text-brand-700" />
              <span>Sleep Duration</span>
            </div>
            <span className="text-sm font-bold text-gray-900">
              {formData.sleepDuration} hrs/night
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-sage-50/80 border border-emerald-100/70">
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-600">
              <CheckCircle2 className="w-4 h-4 text-brand-700" />
              <span>Consistency</span>
            </div>
            <span className="text-xs font-semibold text-gray-900 text-right">
              {getOptionLabel(CONSISTENCY_OPTIONS, formData.bedtimeConsistency)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-sage-50/80 border border-emerald-100/70">
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-600">
              <Coffee className="w-4 h-4 text-brand-700" />
              <span>Daily Caffeine</span>
            </div>
            <span className="text-xs font-semibold text-gray-900 text-right">
              {getOptionLabel(CAFFEINE_CUPS_OPTIONS, formData.caffeineCups)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-sage-50/80 border border-emerald-100/70">
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-600">
              <Activity className="w-4 h-4 text-brand-700" />
              <span>Stress / Quality</span>
            </div>
            <span className="text-xs font-semibold text-gray-900">
              {formData.stressLevel}/10 · {formData.sleepQuality}/10
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-sage-50/80 border border-emerald-100/70">
            <span className="text-xs font-medium text-gray-600">Reported Symptoms</span>
            <span className="text-xs font-bold text-brand-800 px-2.5 py-0.5 rounded-full bg-[#EAF5EF]">
              {symptomCount} selected
            </span>
          </div>
        </div>
      </div>

      {/* ML Phase & Privacy Note */}
      <div className="bg-gradient-to-br from-brand-800 to-brand-900 text-white rounded-3xl p-6 shadow-card">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">Student-First & Private</p>
            <p className="text-[11px] text-emerald-200/90">
              Currently on Step {currentStep + 1} of {ASSESSMENT_STEPS.length}
            </p>
          </div>
        </div>
        <p className="text-xs text-emerald-50/90 leading-relaxed">
          Your responses stay inside your current browser session. After completion, you will see a structured summary ready for SVM model integration in the next phase.
        </p>
      </div>
    </aside>
  );
}
