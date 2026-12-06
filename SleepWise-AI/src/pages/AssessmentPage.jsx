
import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

import AssessmentStepper from '../components/assessment/AssessmentStepper';
import AssessmentStepForm from '../components/assessment/AssessmentStepForm';
import AssessmentSidebar from '../components/assessment/AssessmentSidebar';
import AssessmentSummary from '../components/assessment/AssessmentSummary';

import {
  ASSESSMENT_STEPS,
  INITIAL_ASSESSMENT_DATA,
  SAMPLE_STUDENT_PROFILE,
  validateStep,
} from '../components/assessment/assessmentConfig';

const API_URL = 'https://sleepwiseai2.vercel.app';

export default function AssessmentPage({ onReturnHome }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_ASSESSMENT_DATA);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [backendStatus, setBackendStatus] = useState('not checked');
  const [backendError, setBackendError] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const formCardRef = useRef(null);

  const scrollToFormTop = () => {
    if (formCardRef.current) {
      formCardRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Check the deployed backend before completing the assessment.
  const checkBackendConnection = async () => {
    setIsConnecting(true);
    setBackendError('');
    setBackendStatus('connecting');

    try {
      const response = await fetch(`${API_URL}/health`);

      if (!response.ok) {
        throw new Error('The backend returned an error.');
      }

      const data = await response.json();

      if (!data.model_loaded) {
        throw new Error('The SVM model is not loaded.');
      }

      setBackendStatus('connected');
      return true;
    } catch (error) {
      console.error('Backend connection error:', error);

      setBackendStatus('connection failed');
      setBackendError(
        error.message || 'Unable to connect to the backend.'
      );

      return false;
    } finally {
      setIsConnecting(false);
    }
  };

  const handleNext = async () => {
    const stepErrors = validateStep(currentStep, formData);

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      scrollToFormTop();
      return;
    }

    setErrors({});

    setCompletedSteps((prev) =>
      prev.includes(currentStep)
        ? prev
        : [...prev, currentStep]
    );

    if (currentStep < ASSESSMENT_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
      scrollToFormTop();
      return;
    }

    // Check backend when the final assessment section is completed.
    const connected = await checkBackendConnection();

    if (connected) {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    setErrors({});
    setBackendError('');

    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      scrollToFormTop();
    }
  };

  const handleStepSelect = (stepIndex) => {
    setErrors({});
    setBackendError('');
    setCurrentStep(stepIndex);
  };

  const handleFillSample = () => {
    setFormData(SAMPLE_STUDENT_PROFILE);
    setCompletedSteps([0, 1, 2, 3]);
    setErrors({});
  };

  const handleReset = () => {
    setFormData(INITIAL_ASSESSMENT_DATA);
    setCompletedSteps([]);
    setErrors({});
    setCurrentStep(0);
    setIsSubmitted(false);
    setBackendStatus('not checked');
    setBackendError('');
    setIsConnecting(false);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeStepMeta = ASSESSMENT_STEPS[currentStep];
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <main className="relative overflow-hidden py-8 sm:py-12 lg:py-14">
      <div className="absolute top-0 right-0 -z-10 w-full h-full max-w-4xl pointer-events-none opacity-70">
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover transform translate-x-24 -translate-y-16"
        >
          <path
            d="M300 50C480 -20 620 40 700 120C790 210 820 340 760 460C700 580 550 620 420 590C280 560 160 480 120 360C80 230 130 110 300 50Z"
            fill="url(#assessment-organic-gradient)"
            opacity="0.35"
          />
          <defs>
            <linearGradient
              id="assessment-organic-gradient"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs sm:text-sm font-semibold tracking-wide">
              <span>Sleep Health Assessment</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Student Sleep{' '}
              <span className="text-brand-800">
                Pattern Check-In
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Answer a few quick questions about your schedule,
              caffeine, stress, and sleep habits to build your
              assessment profile.
            </p>
          </div>

          {!isSubmitted && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleFillSample}
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-brand-50 text-brand-800 border border-emerald-200/90 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Fill Sample Profile</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-gray-50 text-gray-600 hover:text-gray-900 border border-emerald-100 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-sm transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Assessment Summary */}
        {isSubmitted ? (
          <AssessmentSummary
            formData={formData}
            backendStatus={backendStatus}
            onEdit={() => setIsSubmitted(false)}
            onReset={handleReset}
            onReturnHome={onReturnHome}
          />
        ) : (
          <>
            <AssessmentStepper
              currentStep={currentStep}
              completedSteps={completedSteps}
              onStepSelect={handleStepSelect}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Main Form Card */}
              <div
                ref={formCardRef}
                className="lg:col-span-8 scroll-mt-24"
              >
                <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-5 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-emerald-100/70">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                        Section {currentStep + 1} of{' '}
                        {ASSESSMENT_STEPS.length}
                      </p>

                      <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-0.5">
                        {activeStepMeta.title}
                      </h2>

                      <p className="text-sm text-gray-500 mt-0.5">
                        {activeStepMeta.description}
                      </p>
                    </div>
                  </div>

                  {hasErrors && (
                    <div className="mb-6 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-rose-700 font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Please complete the highlighted fields below
                        before continuing.
                      </span>
                    </div>
                  )}

                  {backendError && (
                    <div className="mb-6 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-rose-700 font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Backend connection failed: {backendError}
                      </span>
                    </div>
                  )}

                  <AssessmentStepForm
                    currentStep={currentStep}
                    formData={formData}
                    errors={errors}
                    onFieldChange={handleFieldChange}
                  />

                  {/* Step Action Controls */}
                  <div className="mt-8 pt-6 border-t border-emerald-100/70 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handlePrevious}
                      disabled={currentStep === 0 || isConnecting}
                      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border transition ${
                        currentStep === 0
                          ? 'border-gray-100 text-gray-300 bg-gray-50/60 cursor-not-allowed'
                          : 'border-emerald-200/90 text-gray-700 hover:text-brand-800 hover:bg-brand-50 bg-white shadow-sm'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={isConnecting}
                      className="inline-flex items-center justify-center gap-2.5 bg-brand-800 hover:bg-brand-900 disabled:opacity-60 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-pill hover:shadow-lg transition-all duration-200"
                    >
                      {isConnecting ? (
                        <span>Connecting to backend...</span>
                      ) : currentStep < ASSESSMENT_STEPS.length - 1 ? (
                        <>
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Complete Assessment</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Snapshot */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <AssessmentSidebar
                  formData={formData}
                  completedSteps={completedSteps}
                  currentStep={currentStep}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
