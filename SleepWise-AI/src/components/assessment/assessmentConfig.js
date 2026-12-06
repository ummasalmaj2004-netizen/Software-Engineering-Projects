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
  classSchedule: '',

  // Step 2: Sleep Patterns
  sleepDuration: 6.5,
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
  lateNightStudy: '',

  // Step 4: Stress & Symptoms
  stressLevel: 6,
  sleepQuality: 6,
  daytimeSleepiness: '',
  symptoms: [],
};

export const SAMPLE_STUDENT_PROFILE = {
  age: 22,
  gender: 'female',
  academicLevel: 'undergrad-junior-senior',
  classSchedule: 'morning',
  sleepDuration: 5.5,
  bedtime: '01:30',
  wakeTime: '07:00',
  bedtimeConsistency: 'irregular-weekends',
  sleepLatency: '30-60',
  daytimeNaps: 'occasionally',
  caffeineCups: '3-4',
  lastCaffeineTime: 'after-4pm',
  preSleepScreenTime: 'over-60',
  physicalActivity: '1-2-days',
  lateNightStudy: 'weekly',
  stressLevel: 8,
  sleepQuality: 4,
  daytimeSleepiness: 'moderate',
  symptoms: ['difficulty-falling-asleep', 'daytime-fatigue'],
};

export const GENDER_OPTIONS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'non-binary', label: 'Non-binary' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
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

  if (stepIndex === 0) {
    if (!data.age || data.age < 16 || data.age > 65) {
      errors.age = 'Please enter a valid age between 16 and 65.';
    }
    if (!data.gender) errors.gender = 'Please select an option.';
    if (!data.academicLevel) errors.academicLevel = 'Please select your academic level.';
    if (!data.classSchedule) errors.classSchedule = 'Please select your typical schedule.';
  }

  if (stepIndex === 1) {
    if (!data.bedtime) errors.bedtime = 'Please enter your typical bedtime.';
    if (!data.wakeTime) errors.wakeTime = 'Please enter your typical wake-up time.';
    if (!data.bedtimeConsistency) errors.bedtimeConsistency = 'Please select your bedtime consistency.';
    if (!data.sleepLatency) errors.sleepLatency = 'Please select how long it takes to fall asleep.';
    if (!data.daytimeNaps) errors.daytimeNaps = 'Please select your daytime nap frequency.';
  }

  if (stepIndex === 2) {
    if (!data.caffeineCups) errors.caffeineCups = 'Please select your daily caffeine intake.';
    if (!data.lastCaffeineTime) errors.lastCaffeineTime = 'Please select your last caffeine timing.';
    if (!data.preSleepScreenTime) errors.preSleepScreenTime = 'Please select pre-sleep screen exposure.';
    if (!data.physicalActivity) errors.physicalActivity = 'Please select your weekly physical activity.';
    if (!data.lateNightStudy) errors.lateNightStudy = 'Please select how often you study late.';
  }

  if (stepIndex === 3) {
    if (!data.daytimeSleepiness) errors.daytimeSleepiness = 'Please select your daytime sleepiness level.';
    if (!data.symptoms || data.symptoms.length === 0) {
      errors.symptoms = 'Please select at least one option (or "None of the above").';
    }
  }

  return errors;
}

export function getOptionLabel(options, value) {
  const found = options.find((opt) => opt.value === value);
  return found ? found.label : 'Not selected';
}
