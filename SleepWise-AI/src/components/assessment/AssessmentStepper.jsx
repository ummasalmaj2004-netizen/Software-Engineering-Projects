import React from 'react';
import { Check, User, Moon, Coffee, Activity } from 'lucide-react';
import { ASSESSMENT_STEPS } from './assessmentConfig';

const stepIcons = {
  profile: User,
  'sleep-schedule': Moon,
  lifestyle: Coffee,
  'stress-symptoms': Activity,
};

export default function AssessmentStepper({
  currentStep,
  completedSteps,
  onStepSelect,
}) {
  const progressPercent = ((currentStep + 1) / ASSESSMENT_STEPS.length) * 100;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-emerald-100/80 shadow-card p-4 sm:p-6">
      {/* Mobile Compact Header + Progress Bar */}
      <div className="md:hidden space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-brand-800">
          <span>
            Step {currentStep + 1} of {ASSESSMENT_STEPS.length}: {ASSESSMENT_STEPS[currentStep].title}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB]">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-sage-100 overflow-hidden">
          <div
            className="h-full bg-brand-800 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-1 pt-1">
          {ASSESSMENT_STEPS.map((step, index) => {
            const isCurrent = index === currentStep;
            const isCompleted = completedSteps.includes(index);
            const isClickable = isCompleted || index <= Math.max(...completedSteps, currentStep);
            return (
              <button
                key={step.id}
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onStepSelect(index)}
                className={`flex-1 py-1.5 px-1 rounded-xl text-[11px] font-medium transition-all ${
                  isCurrent
                    ? 'bg-brand-800 text-white font-semibold shadow-sm'
                    : isCompleted
                    ? 'bg-brand-50 text-brand-800 hover:bg-brand-100'
                    : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                }`}
              >
                {step.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop / Tablet Stepper */}
      <div className="hidden md:grid grid-cols-4 gap-3 relative">
        {ASSESSMENT_STEPS.map((step, index) => {
          const IconComponent = stepIcons[step.id] || User;
          const isCurrent = index === currentStep;
          const isCompleted = completedSteps.includes(index);
          const maxReachable = completedSteps.length > 0 ? Math.max(...completedSteps) + 1 : 0;
          const isClickable = index <= maxReachable || isCompleted || isCurrent;

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onStepSelect(index)}
              className={`group text-left rounded-2xl p-3.5 border transition-all duration-200 flex items-start gap-3 ${
                isCurrent
                  ? 'bg-[#EAF5EF]/80 border-brand-600 shadow-sm'
                  : isCompleted
                  ? 'bg-white border-emerald-200 hover:border-brand-400 hover:bg-sage-50/50 cursor-pointer'
                  : isClickable
                  ? 'bg-white border-emerald-100/70 hover:border-emerald-200 cursor-pointer'
                  : 'bg-gray-50/70 border-gray-100 opacity-65 cursor-not-allowed'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isCurrent
                    ? 'bg-brand-800 text-white'
                    : isCompleted
                    ? 'bg-brand-100 text-brand-800'
                    : 'bg-sage-100 text-gray-500'
                }`}
              >
                {isCompleted && !isCurrent ? (
                  <Check className="w-4 h-4 stroke-[2.5]" />
                ) : (
                  <IconComponent className="w-4 h-4" />
                )}
              </div>

              <div className="min-w-0">
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isCurrent ? 'text-brand-800' : 'text-gray-400'
                  }`}
                >
                  Step 0{index + 1}
                </p>
                <p
                  className={`text-sm font-bold truncate ${
                    isCurrent ? 'text-gray-900' : 'text-gray-700'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-gray-500 truncate mt-0.5">
                  {step.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
