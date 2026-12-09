
export const ASSESSMENT_STEPS = [
  {
    id: 'profile',
    title: 'Student Profile',
    shortTitle: 'Profile',
    description: 'Basic academic context and daily routine',
  },
  {
    id: 'sleep-schedule',
    title: 'Sleep Patterns',
    shortTitle: 'Sleep',
    description: 'Duration, bedtime consistency & latency',
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & Habits',
    shortTitle: 'Lifestyle',
    description: 'Caffeine, screen exposure & activity',
  },
  {
    id: 'stress-symptoms',
    title: 'Stress & Symptoms',
    shortTitle: 'Symptoms',
    description: 'Stress levels, quality & sleep indicators',
  },
];

export const INITIAL_ASSESSMENT_DATA = {
  // Step 1: Student Profile
  age: 21,
  gender: '',
  academicLevel: '',
  modelAcademicLevel: '',
  classSchedule: '',

  // Step 2: Sleep Patterns
  sleepDuration: 6.5,
  modelSleepDuration: '',
  bedtime: '00:30',
  wakeTime: '07:00',
  bedtimeConsistency: '',
  sleepLatency: '',
  daytimeNaps: '',

  // Step 3: Lifestyle & Habits
  caffeineCups: '',
  lastCaffeineTime: '',
  preSleepScreenTime: '',
  physicalActivity: '',
  physicalActivityLevel: '',
  lateNightStudy: '',
  bmiCategory: '',
  dailyStepsCategory: '',

  // Step 4: Stress & Symptoms
  stressLevel: 6,
  modelStressLevel: '',
  sleepQuality: 6,
  daytimeSleepiness: '',
  symptoms: [],

  // Health measurements required by the SVM
  systolicBP: '',
  diastolicBP: '',
  heartRate: '',
};

export const SAMPLE_STUDENT_PROFILE = {
  age: 22,
  gender: 'female',
  academicLevel: 'undergrad-junior-senior',
  modelAcademicLevel: 'Level-3',
  classSchedule: 'morning',
  sleepDuration: 5.5,
  modelSleepDuration: '4-5 hours',
  bedtime: '01:30',
  wakeTime: '07:00',
  bedtimeConsistency: 'irregular-weekends',
  sleepLatency: '30-60',
  daytimeNaps: 'occasionally',
  caffeineCups: '3-4',
  lastCaffeineTime: 'after-4pm',
  preSleepScreenTime: 'over-60',
  physicalActivity: '1-2-days',
  physicalActivityLevel: 50,
  lateNightStudy: 'weekly',
  bmiCategory: 'Normal (BMI 18.5–24.9)',
  dailyStepsCategory: '8,000–11,999',
  modelStressLevel: 'High',
  stressLevel: 8,
  sleepQuality: 4,
  daytimeSleepiness: 'moderate',
  symptoms: ['difficulty-falling-asleep', 'daytime-fatigue'],
  systolicBP: 120,
  diastolicBP: 75,
  heartRate: 75,
};

export const GENDER_OPTIONS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'non-binary', label: 'Non-binary' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

// Academic options used by the SVM dataset
export const MODEL_ACADEMIC_LEVEL_OPTIONS = [
  { value: 'Level-1', label: 'Level-1' },
  { value: 'Level-2', label: 'Level-2' },
  { value: 'Level-3', label: 'Level-3' },
  { value: 'Level-4', label: 'Level-4' },
];

export const ACADEMIC_LEVEL_OPTIONS = [
  { value: 'undergrad-freshman-soph', label: 'Undergraduate (Year 1–2)', hint: 'Early degree transition' },
  { value: 'undergrad-junior-senior', label: 'Undergraduate (Year 3–4+)', hint: 'Upper-level / capstone' },
  { value: 'postgraduate', label: 'Postgraduate / Master’s', hint: 'Graduate coursework or research' },
  { value: 'doctoral', label: 'PhD / Doctoral', hint: 'Research-intensive schedule' },
];

export const CLASS_SCHEDULE_OPTIONS = [
  { value: 'morning', label: 'Mostly Morning', hint: 'Classes starting 8–10 AM' },
  { value: 'afternoon', label: 'Afternoon / Evening', hint: 'Later start times' },
  { value: 'mixed', label: 'Mixed / Rotating', hint: 'Varies day to day' },
  { value: 'flexible', label: 'Self-Paced / Thesis', hint: 'Mostly flexible hours' },
];

// Exact sleep-duration categories used by the SVM
export const MODEL_SLEEP_DURATION_OPTIONS = [
  { value: 'Less than 4 hours', label: 'Less than 4 hours' },
  { value: '4-5 hours', label: '4–5 hours' },
  { value: '6-7 hours', label: '6–7 hours' },
  { value: '8 hours or more', label: '8 hours or more' },
];

// Exact stress categories used by the SVM
export const MODEL_STRESS_LEVEL_OPTIONS = [
  { value: 'Very Low', label: 'Very Low' },
  { value: 'Low', label: 'Low' },
  { value: 'Moderate', label: 'Moderate' },
  { value: 'High', label: 'High' },
  { value: 'Very High', label: 'Very High' },
];

// Exact BMI categories used by the SVM
export const BMI_CATEGORY_OPTIONS = [
  { value: 'Underweight (BMI < 18.5)', label: 'Underweight' },
  { value: 'Normal (BMI 18.5–24.9)', label: 'Normal' },
  { value: 'Overweight (BMI 25–29.9)', label: 'Overweight' },
  { value: 'Obese (BMI ≥ 30)', label: 'Obese' },
];

// Exact daily-step categories used by the SVM
export const DAILY_STEPS_OPTIONS = [
  { value: 'Less than 4,999', label: 'Less than 4,999 steps' },
  { value: '5,000–7,999', label: '5,000–7,999 steps' },
  { value: '8,000–11,999', label: '8,000–11,999 steps' },
  { value: '12,000–15,999', label: '12,000–15,999 steps' },
  { value: 'More than 16,000', label: 'More than 16,000 steps' },
];

export const CONSISTENCY_OPTIONS = [
  { value: 'very-consistent', label: 'Very Consistent', hint: 'Within ±30 mins daily' },
  { value: 'mostly-consistent', label: 'Mostly Consistent', hint: 'Within ±1 hr on weekdays' },
  { value: 'irregular-weekends', label: 'Irregular on Weekends', hint: 'Shifts 2+ hrs on weekends' },
  { value: 'highly-irregular', label: 'Highly Irregular', hint: 'Unpredictable bedtime nightly' },
];

export const LATENCY_OPTIONS = [
  { value: 'under-15', label: 'Under 15 mins', hint: 'Fall asleep quickly' },
  { value: '15-30', label: '15–30 mins', hint: 'Typical wind-down' },
  { value: '30-60', label: '30–60 mins', hint: 'Takes a while to settle' },
  { value: 'over-60', label: 'Over 60 mins', hint: 'Prolonged restlessness' },
];

export const NAP_OPTIONS = [
  { value: 'never', label: 'Never / Rarely' },
  { value: 'occasionally', label: '1–2 times / week' },
  { value: 'frequently', label: '3+ times / week' },
  { value: 'daily', label: 'Almost daily' },
];

export const CAFFEINE_CUPS_OPTIONS = [
  { value: '0', label: 'None (0 cups)', hint: 'Caffeine-free' },
  { value: '1-2', label: '1–2 servings', hint: 'Coffee, tea, or soda' },
  { value: '3-4', label: '3–4 servings', hint: 'Moderate-high intake' },
  { value: '5-plus', label: '5+ servings', hint: 'Heavy daily intake' },
];

export const LAST_CAFFEINE_OPTIONS = [
  { value: 'none', label: 'No Caffeine' },
  { value: 'before-12pm', label: 'Before 12:00 PM' },
  { value: '12pm-4pm', label: '12:00 PM – 4:00 PM' },
  { value: 'after-4pm', label: 'After 4:00 PM' },
];

export const SCREEN_TIME_OPTIONS = [
  { value: 'none', label: 'No screens', hint: 'Device-free wind-down' },
  { value: 'under-30', label: 'Under 30 mins', hint: 'Brief check before bed' },
  { value: '30-60', label: '30–60 mins', hint: 'Scrolling or studying' },
  { value: 'over-60', label: 'Over 1 hour', hint: 'Extended screen use in bed' },
];

export const ACTIVITY_OPTIONS = [
  { value: '0-days', label: '0 days / week', hint: 'Mostly sedentary' },
  { value: '1-2-days', label: '1–2 days / week', hint: 'Light activity' },
  { value: '3-4-days', label: '3–4 days / week', hint: 'Regular exercise' },
  { value: '5-plus-days', label: '5+ days / week', hint: 'Very active' },
];

export const LATE_STUDY_OPTIONS = [
  { value: 'never', label: 'Never' },
  { value: 'rarely', label: 'Only during exams' },
  { value: 'monthly', label: '1–2 times / month' },
  { value: 'weekly', label: 'Weekly or more' },
];

export const SLEEPINESS_OPTIONS = [
  { value: 'low', label: 'Low', hint: 'Alert throughout lectures' },
  { value: 'mild', label: 'Mild', hint: 'Slight afternoon dip' },
  { value: 'moderate', label: 'Moderate', hint: 'Struggle to focus in class' },
  { value: 'severe', label: 'Severe', hint: 'Frequently nod off during day' },
];

export const SYMPTOM_OPTIONS = [
  { value: 'difficulty-falling-asleep', label: 'Difficulty falling asleep' },
  { value: 'frequent-awakenings', label: 'Waking up frequently at night' },
  { value: 'early-waking', label: 'Waking up too early' },
  { value: 'snoring-gasping', label: 'Loud snoring or gasping' },
  { value: 'daytime-fatigue', label: 'Persistent daytime fatigue' },
  { value: 'restless-legs', label: 'Restless legs before sleep' },
  { value: 'none', label: 'None of the above' },
];

export function validateStep(stepIndex, data) {
  const errors = {};

  // Step 1: Student Profile
  if (stepIndex === 0) {
    if (!data.age || data.age < 16 || data.age > 65) {
      errors.age = 'Please enter a valid age between 16 and 65.';
    }

    if (!data.gender) {
      errors.gender = 'Please select your gender.';
    }

    if (!data.academicLevel) {
      errors.academicLevel = 'Please select your academic level.';
    }

    if (!data.modelAcademicLevel) {
      errors.modelAcademicLevel = 'Please select your model academic level.';
    }

    if (!data.classSchedule) {
      errors.classSchedule = 'Please select your typical schedule.';
    }
  }

  // Step 2: Sleep Patterns
  if (stepIndex === 1) {
    if (!data.modelSleepDuration) {
      errors.modelSleepDuration = 'Please select your sleep duration.';
    }

    if (!data.bedtime) {
      errors.bedtime = 'Please enter your typical bedtime.';
    }

    if (!data.wakeTime) {
      errors.wakeTime = 'Please enter your typical wake-up time.';
    }

    if (!data.bedtimeConsistency) {
      errors.bedtimeConsistency = 'Please select your bedtime consistency.';
    }

    if (!data.sleepLatency) {
      errors.sleepLatency = 'Please select how long it takes to fall asleep.';
    }

    if (!data.daytimeNaps) {
      errors.daytimeNaps = 'Please select your daytime nap frequency.';
    }
  }

  // Step 3: Lifestyle & Habits
  if (stepIndex === 2) {
    if (!data.caffeineCups) {
      errors.caffeineCups = 'Please select your daily caffeine intake.';
    }

    if (!data.lastCaffeineTime) {
      errors.lastCaffeineTime = 'Please select your last caffeine timing.';
    }

    if (!data.preSleepScreenTime) {
      errors.preSleepScreenTime = 'Please select pre-sleep screen exposure.';
    }

    if (!data.physicalActivity) {
      errors.physicalActivity = 'Please select your weekly physical activity.';
    }

    const activityValue = Number(data.physicalActivityLevel);

    if (
      data.physicalActivityLevel === '' ||
      !Number.isFinite(activityValue) ||
      activityValue < 10 ||
      activityValue > 120
    ) {
      errors.physicalActivityLevel =
        'Enter a physical activity value between 10 and 120.';
    }

    if (!data.bmiCategory) {
      errors.bmiCategory = 'Please select your BMI category.';
    }

    if (!data.dailyStepsCategory) {
      errors.dailyStepsCategory = 'Please select your daily steps category.';
    }

    if (!data.lateNightStudy) {
      errors.lateNightStudy = 'Please select how often you study late.';
    }
  }

  // Step 4: Stress & Symptoms
  if (stepIndex === 3) {
    if (!data.modelStressLevel) {
      errors.modelStressLevel = 'Please select your stress level.';
    }

    if (!data.daytimeSleepiness) {
      errors.daytimeSleepiness = 'Please select your daytime sleepiness level.';
    }

    if (!data.symptoms || data.symptoms.length === 0) {
      errors.symptoms =
        'Please select at least one option (or "None of the above").';
    }

    const systolic = Number(data.systolicBP);
    const diastolic = Number(data.diastolicBP);
    const heartRate = Number(data.heartRate);

    if (
      data.systolicBP === '' ||
      !Number.isFinite(systolic) ||
      systolic <= 0
    ) {
      errors.systolicBP = 'Please enter a valid systolic blood pressure.';
    }

    if (
      data.diastolicBP === '' ||
      !Number.isFinite(diastolic) ||
      diastolic <= 0
    ) {
      errors.diastolicBP = 'Please enter a valid diastolic blood pressure.';
    }

    if (
      data.heartRate === '' ||
      !Number.isFinite(heartRate) ||
      heartRate <= 0
    ) {
      errors.heartRate = 'Please enter a valid heart rate.';
    }
  }

  return errors;
}

export function getOptionLabel(options, value) {
  const found = options.find((opt) => opt.value === value);
  return found ? found.label : 'Not selected';
}
