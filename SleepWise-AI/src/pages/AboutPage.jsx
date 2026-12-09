import React from 'react';
import {
  ArrowRight,
  Brain,
  GraduationCap,
  HeartPulse,
  ShieldAlert,
  Target,
  ClipboardCheck,
  BarChart3,
  Cpu,
  Sparkles,
  Mail,
} from 'lucide-react';

const STUDENT_SLEEP_REASONS = [
  {
    id: 'memory',
    title: 'Memory & Academic Focus',
    description:
      'Consistent deep and REM sleep consolidate newly studied material, sharpen lecture concentration, and support exam recall.',
    icon: Brain,
  },
  {
    id: 'stress',
    title: 'Emotional Resilience',
    description:
      'Adequate rest helps regulate cortisol and mood, making heavy coursework deadlines and semester transitions easier to navigate.',
    icon: HeartPulse,
  },
  {
    id: 'health',
    title: 'Long-Term Wellbeing',
    description:
      'Chronic short sleep weakens immunity, increases daytime fatigue, and reinforces unhealthy late-night caffeine cycles.',
    icon: GraduationCap,
  },
];

const PROJECT_OBJECTIVES = [
  {
    number: '01',
    title: 'Accessible Early Screening',
    description:
      'Provide students with a quick, approachable self-assessment to reflect on sleep duration, timing, caffeine, and stress.',
  },
  {
    number: '02',
    title: 'Pattern-Driven AI Classification',
    description:
      'Prepare structured behavioural inputs for Support Vector Machine (SVM) analysis to highlight potential sleep disorder indicators.',
  },
  {
    number: '03',
    title: 'Clear Visual Understanding',
    description:
      'Translate sleep metrics into clean charts and student-friendly explanations rather than opaque clinical jargon.',
  },
  {
    number: '04',
    title: 'Practical Preventive Guidance',
    description:
      'Encourage sustainable, evidence-aligned sleep hygiene habits tailored to university schedules before problems escalate.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 'Step 1',
    title: 'Lifestyle & Sleep Check-In',
    description:
      'Students complete a 4-part questionnaire covering schedule, duration, caffeine, screen exposure, stress, and sleep symptoms.',
    icon: ClipboardCheck,
  },
  {
    step: 'Step 2',
    title: 'Feature Structuring',
    description:
      'Responses are organised into clean numerical and categorical indicators capturing both sleep habits and subjective quality.',
    icon: BarChart3,
  },
  {
    step: 'Step 3',
    title: 'SVM Model Analysis (Next Phase)',
    description:
      'The planned Support Vector Machine backend will classify sleep health patterns and identify potential disorder risk categories.',
    icon: Cpu,
  },
  {
    step: 'Step 4',
    title: 'Insights & Habit Tips',
    description:
      'Students receive understandable pattern summaries and practical recommendations to support healthier rest.',
    icon: Sparkles,
  },
];

export default function AboutPage({ onStartAssessment, onViewInsights }) {
  return (
    <main className="relative overflow-hidden py-8 sm:py-12 lg:py-14">

      {/* Background Design */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full max-w-4xl pointer-events-none opacity-70">
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover transform translate-x-24 -translate-y-16"
        >
          <path
            d="M300 50C480 -20 620 40 700 120C790 210 820 340 760 460C700 580 550 620 420 590C280 560 160 480 120 360C80 230 130 110 300 50Z"
            fill="url(#about-organic-gradient)"
            opacity="0.35"
          />
          <defs>
            <linearGradient
              id="about-organic-gradient"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Hero / Introduction */}
        <section className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs sm:text-sm font-semibold tracking-wide">
            <span>About SleepWise AI</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Helping University Students Build{' '}
            <span className="text-brand-800">Healthier Sleep</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            SleepWise AI is a student-focused sleep health awareness platform
            designed to turn everyday sleep, caffeine, and stress habits into
            clear insights and practical guidance.
          </p>
        </section>

        {/* Purpose & Problem Statement */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 sm:p-8 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>

            <h2 className="text-xl font-extrabold text-gray-900">
              Purpose of SleepWise AI
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Many students recognise when they feel exhausted, yet struggle
              to pinpoint which daily habits—such as irregular bedtimes,
              late-afternoon caffeine, or pre-sleep screen exposure—are
              driving poor rest. SleepWise AI exists to make sleep
              self-reflection simple, structured, and actionable.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 sm:p-8 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>

            <h2 className="text-xl font-extrabold text-gray-900">
              The Problem It Addresses
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              University life frequently normalises all-nighters, shifting
              class schedules, high academic stress, and weekend sleep
              catch-up. Over time, these patterns mask early warning signs
              of sleep disorders like insomnia or severe sleep deprivation
              until academic performance and wellbeing suffer.
            </p>
          </div>

        </section>

        {/* Why Sleep Health Matters */}
        <section className="space-y-5">

          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
              Student Wellbeing
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Why Sleep Health Matters at University
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STUDENT_SLEEP_REASONS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-emerald-100/80 shadow-card hover:shadow-card-hover transition-all p-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </section>

        {/* Project Objectives */}
        <section className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 sm:p-8 lg:p-10 space-y-6">

          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
              Core Goals
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Project Objectives
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PROJECT_OBJECTIVES.map((obj) => (
              <div
                key={obj.number}
                className="rounded-2xl bg-sage-50/70 border border-emerald-100/80 p-5 flex items-start gap-4"
              >
                <span className="w-10 h-10 rounded-xl bg-brand-800 text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                  {obj.number}
                </span>

                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-1">
                    {obj.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {obj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* How SleepWise AI Works */}
        <section className="space-y-5">

          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs font-semibold mb-2">
              Workflow Overview
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              How SleepWise AI Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl border border-emerald-100/80 shadow-card p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
                        <IconComponent className="w-5 h-5" />
                      </div>

                      <span className="text-xs font-bold text-brand-700 bg-[#EAF5EF] px-2.5 py-1 rounded-full">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </section>

        {/* Educational Notice and Developer Profile */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Educational Notice */}
          <div className="lg:col-span-7 bg-gradient-to-br from-brand-800 to-brand-900 text-white rounded-3xl p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-5">

            <div className="space-y-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-xs font-semibold">
                Educational & Preventive Purpose
              </span>

              <h2 className="text-2xl font-extrabold tracking-tight">
                Awareness First, Not Clinical Diagnosis
              </h2>

              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                SleepWise AI is built as an educational and preventive
                wellbeing tool for university students. Its insights are
                designed to promote healthier sleep habits and early
                self-awareness—not to replace evaluation or care from a
                qualified healthcare professional.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">

              <button
                type="button"
                onClick={onStartAssessment}
                className="inline-flex items-center gap-2 bg-white text-brand-900 hover:bg-emerald-50 font-semibold text-sm px-6 py-2.5 rounded-full shadow-sm transition"
              >
                <span>Start Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onViewInsights}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm px-5 py-2.5 rounded-full transition"
              >
                <span>Explore Insights</span>
              </button>

            </div>
          </div>

          {/* Developer Profile */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 sm:p-8 flex flex-col justify-center gap-5">

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">

              <img
                src="/developer-profile.webp"
                alt="Ummasalma Jamil"
                className="w-32 h-32 rounded-2xl object-cover object-center border-4 border-[#EAF5EF] shadow-sm"
              />

              <div className="text-center sm:text-left space-y-2">

                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF5EF] text-brand-800 text-xs font-semibold">
                  About the Developer
                </span>

                <h2 className="text-xl font-extrabold text-gray-900">
                  Ummasalma Jamil
                </h2>

                <p className="text-sm text-gray-500">
                  Data Science Student
                </p>

                <p className="text-sm text-gray-500">
                  Albukhary International University
                </p>

              </div>
            </div>

            <div className="space-y-3">

              <p className="text-sm text-gray-600 leading-relaxed">
                I am a Data Science student with an interest in artificial
                intelligence, machine learning, and developing
                technology-driven solutions. SleepWise AI reflects my
                interest in using data and technology to promote student
                wellbeing and healthier sleep habits.
              </p>

              <div className="flex items-center gap-2 text-sm text-brand-800 break-all">

                <Mail className="w-4 h-4 shrink-0" />

                <a
                  href="mailto:ummasalmaj2004@gmail.com"
                  className="hover:underline"
                >
                  ummasalmaj2004@gmail.com
                </a>

              </div>
            </div>
          </div>

        </section>

      </div>
    </main>
  );
}