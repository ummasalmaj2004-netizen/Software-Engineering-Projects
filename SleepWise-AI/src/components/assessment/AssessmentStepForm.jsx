import React from 'react';
import { AlertCircle, Check } from 'lucide-react';
import {
  GENDER_OPTIONS,
  ACADEMIC_LEVEL_OPTIONS,
  CLASS_SCHEDULE_OPTIONS,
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
} from './assessmentConfig';

function FieldLabel({ label, hint, required, error }) {
  return (
    <div className="mb-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <label className="text-sm font-bold text-gray-900">
          {label}
          {required && <span className="text-brand-700 ml-1">*</span>}
        </label>
        {hint && <span className="text-xs text-gray-400 hidden sm:inline">{hint}</span>}
      </div>
      {error && (
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

function OptionGroup({
  label,
  hint,
  required,
  options,
  value,
  onChange,
  error,
  columns = 'grid-cols-1 sm:grid-cols-2',
}) {
  return (
    <div>
      <FieldLabel label={label} hint={hint} required={required} error={error} />
      <div className={`grid ${columns} gap-2.5`}>
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={isSelected}
              className={`text-left px-4 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-brand-50 border-brand-700 ring-1 ring-brand-700/20 text-brand-900 shadow-sm'
                  : 'bg-white border-emerald-100/90 hover:border-brand-300 hover:bg-sage-50/60 text-gray-700'
              }`}
            >
              <div className="min-w-0">
                <p className={`text-sm ${isSelected ? 'font-bold text-brand-900' : 'font-medium text-gray-800'}`}>
                  {option.label}
                </p>
                {option.hint && (
                  <p className="text-xs text-gray-500 mt-0.5">{option.hint}</p>
                )}
              </div>
              <span
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-brand-800 border-brand-800 text-white'
                    : 'border-emerald-200 bg-white'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ScaleControl({
  label,
  hint,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  badgeText,
  leftLabel,
  rightLabel,
}) {
  return (
    <div className="bg-sage-50/70 rounded-2xl p-4 sm:p-5 border border-emerald-100/80">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <p className="text-sm font-bold text-gray-900">{label}</p>
          {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200/80 shadow-sm">
          <span className="text-base font-extrabold text-brand-800">
            {value}
            {unit}
          </span>
          {badgeText && (
            <span className="text-xs font-semibold text-brand-700 border-l border-emerald-100 pl-2">
              {badgeText}
            </span>
          )}
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-brand-800"
      />

      <div className="flex items-center justify-between text-[11px] font-medium text-gray-500 mt-2">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}

function getDurationBadge(hours) {
  if (hours < 6) return 'Short Sleep';
  if (hours <= 9) return 'Recommended Range';
  return 'Extended Sleep';
}

function getStressBadge(level) {
  if (level <= 3) return 'Low Stress';
  if (level <= 6) return 'Moderate Stress';
  return 'High Stress';
}

function getQualityBadge(level) {
  if (level <= 3) return 'Poor';
  if (level <= 6) return 'Fair';
  if (level <= 8) return 'Good';
  return 'Restorative';
}

export default function AssessmentStepForm({
  currentStep,
  formData,
  errors,
  onFieldChange,
}) {
  const handleSymptomToggle = (value) => {
    const current = formData.symptoms || [];
    if (value === 'none') {
      onFieldChange('symptoms', current.includes('none') ? [] : ['none']);
      return;
    }
    const withoutNone = current.filter((item) => item !== 'none');
    const updated = withoutNone.includes(value)
      ? withoutNone.filter((item) => item !== value)
      : [...withoutNone, value];
    onFieldChange('symptoms', updated);
  };

  if (currentStep === 0) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <FieldLabel
              label="Age"
              hint="Years (16–65)"
              required
              error={errors.age}
            />
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={16}
                max={65}
                value={formData.age}
                onChange={(e) => onFieldChange('age', e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full px-4 py-3 rounded-2xl border border-emerald-100/90 bg-white text-gray-900 font-semibold focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-700/15 transition"
                placeholder="e.g. 21"
              />
            </div>
          </div>

          <div className="bg-sage-50/70 rounded-2xl p-4 border border-emerald-100/80 flex items-center">
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Your academic routine and age help contextualize sleep timing norms for university students.
            </p>
          </div>
        </div>

        <OptionGroup
          label="Gender"
          required
          options={GENDER_OPTIONS}
          value={formData.gender}
          onChange={(val) => onFieldChange('gender', val)}
          error={errors.gender}
          columns="grid-cols-2 sm:grid-cols-4"
        />

        <OptionGroup
          label="Academic Level"
          required
          options={ACADEMIC_LEVEL_OPTIONS}
          value={formData.academicLevel}
          onChange={(val) => onFieldChange('academicLevel', val)}
          error={errors.academicLevel}
        />

        <OptionGroup
          label="Typical Class or Study Schedule"
          required
          options={CLASS_SCHEDULE_OPTIONS}
          value={formData.classSchedule}
          onChange={(val) => onFieldChange('classSchedule', val)}
          error={errors.classSchedule}
        />
      </div>
    );
  }

  if (currentStep === 1) {
    return (
      <div className="space-y-6">
        <ScaleControl
          label="Average Nightly Sleep Duration"
          hint="Estimate your actual sleep hours on a typical semester week"
          value={formData.sleepDuration}
          min={3}
          max={12}
          step={0.5}
          unit=" hrs"
          onChange={(val) => onFieldChange('sleepDuration', val)}
          badgeText={getDurationBadge(formData.sleepDuration)}
          leftLabel="3 hrs"
          rightLabel="12 hrs"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <FieldLabel
              label="Typical Bedtime"
              hint="When you try to sleep"
              required
              error={errors.bedtime}
            />
            <input
              type="time"
              value={formData.bedtime}
              onChange={(e) => onFieldChange('bedtime', e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-emerald-100/90 bg-white text-gray-900 font-semibold focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-700/15 transition"
            />
          </div>

          <div>
            <FieldLabel
              label="Typical Wake-Up Time"
              hint="On class days"
              required
              error={errors.wakeTime}
            />
            <input
              type="time"
              value={formData.wakeTime}
              onChange={(e) => onFieldChange('wakeTime', e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-emerald-100/90 bg-white text-gray-900 font-semibold focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-700/15 transition"
            />
          </div>
        </div>

        <OptionGroup
          label="Bedtime Consistency"
          required
          options={CONSISTENCY_OPTIONS}
          value={formData.bedtimeConsistency}
          onChange={(val) => onFieldChange('bedtimeConsistency', val)}
          error={errors.bedtimeConsistency}
        />

        <OptionGroup
          label="Time Needed to Fall Asleep"
          required
          options={LATENCY_OPTIONS}
          value={formData.sleepLatency}
          onChange={(val) => onFieldChange('sleepLatency', val)}
          error={errors.sleepLatency}
        />

        <OptionGroup
          label="Daytime Naps"
          required
          options={NAP_OPTIONS}
          value={formData.daytimeNaps}
          onChange={(val) => onFieldChange('daytimeNaps', val)}
          error={errors.daytimeNaps}
          columns="grid-cols-2 sm:grid-cols-4"
        />
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <div className="space-y-6">
        <OptionGroup
          label="Daily Caffeine Intake"
          hint="Coffee, espresso, matcha, energy drinks"
          required
          options={CAFFEINE_CUPS_OPTIONS}
          value={formData.caffeineCups}
          onChange={(val) => onFieldChange('caffeineCups', val)}
          error={errors.caffeineCups}
        />

        <OptionGroup
          label="Last Caffeine Timing"
          required
          options={LAST_CAFFEINE_OPTIONS}
          value={formData.lastCaffeineTime}
          onChange={(val) => onFieldChange('lastCaffeineTime', val)}
          error={errors.lastCaffeineTime}
          columns="grid-cols-2 sm:grid-cols-4"
        />

        <OptionGroup
          label="Pre-Sleep Screen Exposure"
          hint="Phone, laptop, or tablet right before sleeping"
          required
          options={SCREEN_TIME_OPTIONS}
          value={formData.preSleepScreenTime}
          onChange={(val) => onFieldChange('preSleepScreenTime', val)}
          error={errors.preSleepScreenTime}
        />

        <OptionGroup
          label="Weekly Physical Activity"
          required
          options={ACTIVITY_OPTIONS}
          value={formData.physicalActivity}
          onChange={(val) => onFieldChange('physicalActivity', val)}
          error={errors.physicalActivity}
        />

        <OptionGroup
          label="Late-Night Studying or All-Nighters"
          required
          options={LATE_STUDY_OPTIONS}
          value={formData.lateNightStudy}
          onChange={(val) => onFieldChange('lateNightStudy', val)}
          error={errors.lateNightStudy}
          columns="grid-cols-2 sm:grid-cols-4"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ScaleControl
          label="Academic & Personal Stress Level"
          hint="1 = Very calm, 10 = Overwhelmed"
          value={formData.stressLevel}
          min={1}
          max={10}
          unit="/10"
          onChange={(val) => onFieldChange('stressLevel', val)}
          badgeText={getStressBadge(formData.stressLevel)}
          leftLabel="1 (Low)"
          rightLabel="10 (Extreme)"
        />

        <ScaleControl
          label="Subjective Sleep Quality"
          hint="How rested do you feel upon waking?"
          value={formData.sleepQuality}
          min={1}
          max={10}
          unit="/10"
          onChange={(val) => onFieldChange('sleepQuality', val)}
          badgeText={getQualityBadge(formData.sleepQuality)}
          leftLabel="1 (Very Poor)"
          rightLabel="10 (Excellent)"
        />
      </div>

      <OptionGroup
        label="Daytime Sleepiness Level"
        required
        options={SLEEPINESS_OPTIONS}
        value={formData.daytimeSleepiness}
        onChange={(val) => onFieldChange('daytimeSleepiness', val)}
        error={errors.daytimeSleepiness}
      />

      <div>
        <FieldLabel
          label="Sleep Symptoms & Indicators"
          hint="Select all that apply over the past month"
          required
          error={errors.symptoms}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SYMPTOM_OPTIONS.map((symptom) => {
            const isSelected = (formData.symptoms || []).includes(symptom.value);
            return (
              <button
                key={symptom.value}
                type="button"
                onClick={() => handleSymptomToggle(symptom.value)}
                aria-pressed={isSelected}
                className={`text-left px-4 py-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-brand-50 border-brand-700 ring-1 ring-brand-700/20 text-brand-900 shadow-sm'
                    : 'bg-white border-emerald-100/90 hover:border-brand-300 hover:bg-sage-50/60 text-gray-700'
                }`}
              >
                <span className={`text-sm ${isSelected ? 'font-bold text-brand-900' : 'font-medium text-gray-800'}`}>
                  {symptom.label}
                </span>
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-brand-800 border-brand-800 text-white'
                      : 'border-emerald-200 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
