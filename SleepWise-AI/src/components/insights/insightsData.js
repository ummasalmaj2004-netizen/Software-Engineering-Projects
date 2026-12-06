export const DEMO_SCENARIOS = {
  balanced: {
    id: 'balanced',
    label: 'Balanced Semester Week',
    badge: 'Sample Profile A',
    description:
      'A student maintaining fairly steady weekday sleep with slight weekend catch-up and moderate coursework load.',
    summary: {
      avgDuration: '7.3 hrs',
      durationDelta: '+0.3 hrs vs last week',
      durationNote: 'Within 7–9 hr student target',
      qualityScore: '7.6 / 10',
      qualityStatus: 'Good Restfulness',
      qualityNote: 'Minimal nighttime awakenings',
      consistencyDrift: '±45 min',
      consistencyStatus: 'Steady Rhythm',
      consistencyNote: 'Low social jetlag risk',
      caffeineStress: 'Low–Moderate',
      caffeineNote: 'Cutoff before 3:00 PM',
    },
    weeklyData: [
      { day: 'Mon', hours: 7.2, quality: 7.5, stress: 4.5, bedtime: '11:30 PM', wake: '6:45 AM' },
      { day: 'Tue', hours: 7.0, quality: 7.2, stress: 5.0, bedtime: '11:45 PM', wake: '6:45 AM' },
      { day: 'Wed', hours: 6.8, quality: 7.0, stress: 5.8, bedtime: '12:00 AM', wake: '6:50 AM' },
      { day: 'Thu', hours: 7.1, quality: 7.4, stress: 5.2, bedtime: '11:40 PM', wake: '6:50 AM' },
      { day: 'Fri', hours: 7.4, quality: 7.8, stress: 4.0, bedtime: '12:15 AM', wake: '7:40 AM' },
      { day: 'Sat', hours: 8.1, quality: 8.4, stress: 3.0, bedtime: '12:30 AM', wake: '8:35 AM' },
      { day: 'Sun', hours: 7.6, quality: 8.0, stress: 3.8, bedtime: '11:35 PM', wake: '7:10 AM' },
    ],
    sleepComposition: [
      { label: 'Deep Restorative Sleep', percent: 22, color: '#0d5c46' },
      { label: 'REM Sleep (Memory & Focus)', percent: 24, color: '#2ea87e' },
      { label: 'Light Sleep', percent: 48, color: '#99dec0' },
      { label: 'Brief Awakenings', percent: 6, color: '#cbd5e1' },
    ],
    habitMetrics: [
      { label: 'Bedtime Consistency', value: '84%', score: 84, detail: 'Bedtime stays within a 45-min window most nights' },
      { label: 'Caffeine Cutoff Discipline', value: '80%', score: 80, detail: '1–2 servings, usually finished before mid-afternoon' },
      { label: 'Pre-Sleep Screen Hygiene', value: '68%', score: 68, detail: '20–30 mins of light phone use before bed' },
      { label: 'Weekly Physical Activity', value: '75%', score: 75, detail: '3–4 moderate sessions supporting deeper sleep' },
    ],
  },
  examWeek: {
    id: 'examWeek',
    label: 'Exam Week Crunch',
    badge: 'Sample Profile B',
    description:
      'High academic stress, late-evening caffeine, and shortened weekday sleep followed by weekend recovery.',
    summary: {
      avgDuration: '5.8 hrs',
      durationDelta: '-1.4 hrs below target',
      durationNote: 'Cumulative sleep debt',
      qualityScore: '5.2 / 10',
      qualityStatus: 'Fragmented Sleep',
      qualityNote: 'Elevated sleep latency',
      consistencyDrift: '±135 min',
      consistencyStatus: 'Irregular Rhythm',
      consistencyNote: 'Noticeable weekend rebound',
      caffeineStress: 'High Impact',
      caffeineNote: 'Late-evening coffee & high stress',
    },
    weeklyData: [
      { day: 'Mon', hours: 5.5, quality: 5.2, stress: 7.8, bedtime: '1:30 AM', wake: '7:00 AM' },
      { day: 'Tue', hours: 5.2, quality: 4.8, stress: 8.4, bedtime: '1:50 AM', wake: '7:05 AM' },
      { day: 'Wed', hours: 4.9, quality: 4.4, stress: 8.9, bedtime: '2:15 AM', wake: '7:10 AM' },
      { day: 'Thu', hours: 5.4, quality: 5.0, stress: 8.2, bedtime: '1:40 AM', wake: '7:05 AM' },
      { day: 'Fri', hours: 6.0, quality: 5.6, stress: 6.8, bedtime: '1:10 AM', wake: '7:15 AM' },
      { day: 'Sat', hours: 8.3, quality: 6.5, stress: 4.5, bedtime: '2:00 AM', wake: '10:20 AM' },
      { day: 'Sun', hours: 6.7, quality: 5.8, stress: 6.2, bedtime: '12:45 AM', wake: '7:30 AM' },
    ],
    sleepComposition: [
      { label: 'Deep Restorative Sleep', percent: 15, color: '#0d5c46' },
      { label: 'REM Sleep (Memory & Focus)', percent: 18, color: '#2ea87e' },
      { label: 'Light Sleep', percent: 53, color: '#99dec0' },
      { label: 'Brief Awakenings', percent: 14, color: '#cbd5e1' },
    ],
    habitMetrics: [
      { label: 'Bedtime Consistency', value: '42%', score: 42, detail: '2+ hr shift between weekdays and Saturday morning' },
      { label: 'Caffeine Cutoff Discipline', value: '38%', score: 38, detail: '3–4 cups including energy drinks after 5:00 PM' },
      { label: 'Pre-Sleep Screen Hygiene', value: '35%', score: 35, detail: 'Laptop revision in bed right up to sleep onset' },
      { label: 'Weekly Physical Activity', value: '40%', score: 40, detail: 'Reduced movement during intensive revision days' },
    ],
  },
  lateStudier: {
    id: 'lateStudier',
    label: 'Late-Night Studier',
    badge: 'Sample Profile C',
    description:
      'Adequate total hours on paper, but delayed circadian timing and heavy screen exposure reduce morning alertness.',
    summary: {
      avgDuration: '6.6 hrs',
      durationDelta: 'Delayed phase pattern',
      durationNote: '2:00 AM average sleep onset',
      qualityScore: '6.1 / 10',
      qualityStatus: 'Moderate Quality',
      qualityNote: 'Groggy morning wake-ups',
      consistencyDrift: '±95 min',
      consistencyStatus: 'Moderate Drift',
      consistencyNote: 'Early lectures clash with bedtime',
      caffeineStress: 'Moderate–High',
      caffeineNote: 'Screen & late study load',
    },
    weeklyData: [
      { day: 'Mon', hours: 6.1, quality: 5.8, stress: 6.5, bedtime: '2:00 AM', wake: '8:05 AM' },
      { day: 'Tue', hours: 6.3, quality: 6.0, stress: 6.2, bedtime: '1:45 AM', wake: '8:05 AM' },
      { day: 'Wed', hours: 5.8, quality: 5.5, stress: 7.0, bedtime: '2:15 AM', wake: '8:00 AM' },
      { day: 'Thu', hours: 6.4, quality: 6.1, stress: 6.4, bedtime: '1:50 AM', wake: '8:15 AM' },
      { day: 'Fri', hours: 6.8, quality: 6.4, stress: 5.5, bedtime: '2:20 AM', wake: '9:10 AM' },
      { day: 'Sat', hours: 7.9, quality: 7.1, stress: 4.0, bedtime: '2:45 AM', wake: '10:40 AM' },
      { day: 'Sun', hours: 6.9, quality: 6.2, stress: 5.8, bedtime: '1:40 AM', wake: '8:35 AM' },
    ],
    sleepComposition: [
      { label: 'Deep Restorative Sleep', percent: 18, color: '#0d5c46' },
      { label: 'REM Sleep (Memory & Focus)', percent: 21, color: '#2ea87e' },
      { label: 'Light Sleep', percent: 51, color: '#99dec0' },
      { label: 'Brief Awakenings', percent: 10, color: '#cbd5e1' },
    ],
    habitMetrics: [
      { label: 'Bedtime Consistency', value: '56%', score: 56, detail: 'Late bedtimes collide with 8 AM morning classes' },
      { label: 'Caffeine Cutoff Discipline', value: '58%', score: 58, detail: 'Afternoon tea or iced coffee around 4:00 PM' },
      { label: 'Pre-Sleep Screen Hygiene', value: '45%', score: 45, detail: 'Over 60 mins of bright screen use after midnight' },
      { label: 'Weekly Physical Activity', value: '62%', score: 62, detail: '1–2 campus walks or gym visits per week' },
    ],
  },
};

export const SLEEP_PATTERN_EXPLANATIONS = [
  {
    id: 'social-jetlag',
    title: 'Weekend Catch-Up & "Social Jetlag"',
    summary:
      'Sleeping 2+ hours later on Saturdays and Sundays shifts your internal body clock, making Monday morning classes feel like waking up in a different time zone.',
    tag: 'Timing & Consistency',
  },
  {
    id: 'caffeine-half-life',
    title: 'Late Caffeine & Reduced Deep Sleep',
    summary:
      'Caffeine has a half-life of roughly 5–6 hours. Even when you fall asleep after an evening drink, deep restorative stages can be noticeably lighter.',
    tag: 'Stimulant Timing',
  },
  {
    id: 'stress-latency',
    title: 'Academic Stress & Sleep Latency',
    summary:
      'High pre-exam stress elevates evening alertness, stretching the time needed to fall asleep and triggering fragmented awakenings.',
    tag: 'Cognitive Arousal',
  },
];

export const IMPROVEMENT_TIPS = [
  {
    id: 'wake-anchor',
    title: 'Protect a Consistent Wake Anchor',
    description:
      'Keep your wake-up time within a 60-minute window—even on weekends—to stabilize circadian alertness naturally.',
    impact: 'High Impact',
  },
  {
    id: 'caffeine-cutoff',
    title: 'Set an 8-Hour Caffeine Cutoff',
    description:
      'Shift coffee, matcha, or energy drinks earlier into the morning or early afternoon to preserve deep slow-wave sleep.',
    impact: 'Quick Win',
  },
  {
    id: 'wind-down',
    title: 'Create a 30-Minute Screen Buffer',
    description:
      'Dim display brightness and step away from coursework at least 30 minutes before bed so your brain separates study from rest.',
    impact: 'Evening Habit',
  },
  {
    id: 'power-nap',
    title: 'Cap Daytime Naps at 20 Minutes',
    description:
      'Short early-afternoon naps restore focus without draining nighttime sleep drive or causing groggy sleep inertia.',
    impact: 'Energy Balance',
  },
];

export const UNDERSTANDING_GUIDE_STEPS = [
  {
    step: '01',
    title: 'Compare Duration Against Consistency',
    detail:
      'Total sleep hours matter, but a regular bedtime and wake window often predicts daytime alertness just as strongly as duration alone.',
  },
  {
    step: '02',
    title: 'Spot Habit-to-Quality Correlations',
    detail:
      'Look at how spikes in academic stress or late-day caffeine line up with dips in next-day sleep quality rather than judging a single rough night.',
  },
  {
    step: '03',
    title: 'Focus on One Habit Adjustment at a Time',
    detail:
      'Changing wake times, caffeine timing, and screen habits simultaneously is hard during busy semesters—start with the lowest-friction improvement first.',
  },
];
