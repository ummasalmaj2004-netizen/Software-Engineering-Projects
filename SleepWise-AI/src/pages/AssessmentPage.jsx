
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
// Convert assessment answers into the exact numerical format
// used when training the SVM model.
function buildPredictionPayload(data) {
  const sleepDurationMapping = {
    'Less than 4 hours': 0,
    '4-5 hours': 1,
    '6-7 hours': 2,
    '8 hours or more': 3,
  };

  const stressMapping = {
    'Very Low': 0,
    Low: 1,
    Moderate: 2,
    High: 3,
    'Very High': 4,
  };

  const bmiMapping = {
    'Underweight (BMI < 18.5)': 0,
    'Normal (BMI 18.5–24.9)': 1,
    'Overweight (BMI 25–29.9)': 2,
    'Obese (BMI ≥ 30)': 3,
  };

  const stepsMapping = {
    'Less than 4,999': 0,
    '5,000–7,999': 1,
    '8,000–11,999': 2,
    '12,000–15,999': 3,
    'More than 16,000': 4,
  };

  const academicMapping = {
    'Level-1': 0,
    'Level-2': 1,
    'Level-3': 2,
    'Level-4': 3,
  };

  if (!['female', 'male'].includes(data.gender)) {
    throw new Error(
      'The SVM model supports Female and Male categories only. Please select one of these categories to receive a prediction.'
    );
  }

  const payload = {
    Age: Number(data.age),
    'Sleep Duration': sleepDurationMapping[data.modelSleepDuration],
    'Physical Activity Level': Number(data.physicalActivityLevel),
    'Stress Level': stressMapping[data.modelStressLevel],
    'BMI Category': bmiMapping[data.bmiCategory],
    'Systolic BP': Number(data.systolicBP),
    'Diastolic BP': Number(data.diastolicBP),
    'Heart Rate (bpm)': Number(data.heartRate),
    'Daily Steps Category': stepsMapping[data.dailyStepsCategory],
    'Academic Level': academicMapping[data.modelAcademicLevel],
    Gender_Male: data.gender === 'male' ? 1 : 0,
  };

  // Ensure no category was accidentally left unmapped.
  if (Object.values(payload).some((value) => !Number.isFinite(value))) {
    throw new Error(
      'Some assessment answers could not be converted into model inputs. Please review your answers.'
    );
  }

  return payload;
}

export default function AssessmentPage({ onReturnHome, onViewInsights }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_ASSESSMENT_DATA);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [backendStatus, setBackendStatus] = useState('not checked');
  const [backendError, setBackendError] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);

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

    setBackendError('');
  };

  // Check whether the deployed backend and SVM model are available.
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
// Send model inputs and the complete assessment to the backend.
const requestPrediction = async () => {
  const payload = buildPredictionPayload(formData);

  const response = await fetch(`${API_URL}/predict`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    features: payload,
    assessment: formData,
  }),
});

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.detail || 'The SVM prediction request failed.'
    );
  }

  return result;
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

    // Check the backend before requesting a prediction.
    const connected = await checkBackendConnection();

    if (!connected) {
      return;
    }

    try {
      setIsConnecting(true);
      setBackendError('');

      // Convert answers into the exact SVM input format.
      const prediction = await requestPrediction();

      setPredictionResult(prediction);

      // Save both assessment answers and prediction.
      const savedAssessment = {
        ...formData,
        prediction: prediction,
        predictionDate: new Date().toISOString(),
      };

      localStorage.setItem(
        'sleepwise_assessment',
        JSON.stringify(savedAssessment)
      );

      setBackendStatus('prediction successful');
      setIsSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } catch (error) {
      console.error('SVM prediction error:', error);

      setBackendStatus('prediction failed');
      setBackendError(
        error.message || 'Unable to generate your sleep prediction.'
      );
    } finally {
      setIsConnecting(false);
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
    setPredictionResult(null);
    setBackendError('');
  };

  const handleReset = () => {
    // Clear the previously saved assessment.
    localStorage.removeItem('sleepwise_assessment');

    setFormData(INITIAL_ASSESSMENT_DATA);
    setCompletedSteps([]);
    setErrors({});
    setCurrentStep(0);
    setIsSubmitted(false);
    setBackendStatus('not checked');
    setBackendError('');
    setIsConnecting(false);
    setPredictionResult(null);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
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
  <div className="space-y-5">
    <AssessmentSummary
      formData={formData}
      backendStatus={backendStatus}
      predictionResult={predictionResult}
      onEdit={() => setIsSubmitted(false)}
      onReset={handleReset}
      onReturnHome={onReturnHome}
    />

    <div className="flex justify-center">
      <button
        type="button"
        onClick={onViewInsights}
        className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white font-semibold px-7 py-3.5 rounded-full shadow-sm transition"
      >
        View My Insights
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </div>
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
                        Prediction error: {backendError}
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
                        <span>Generating Results...</span>
                      ) : currentStep < ASSESSMENT_STEPS.length - 1 ? (
                        <>
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Generate Sleep Result</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>fconst API_URL = '/api';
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
