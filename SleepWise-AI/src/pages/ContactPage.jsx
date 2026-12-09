
import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

const INITIAL_CONTACT_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FEEDBACK_TOPICS = [
  'Assessment Experience & Questions',
  'Insights & Charts Feedback',
  'Student Sleep Research Collaboration',
  'General Question or Bug Report',
];

function validateContactForm(values) {
  const errors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }

  return errors;
}

export default function ContactPage({ onViewAbout }) {
  const [formValues, setFormValues] = useState(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (field, value) => {
    setFormValues((prev) => ({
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    const payload = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim(),
      message: formValues.message.trim(),
    };

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([payload]);

      if (error) {
        throw error;
      }

      setSubmittedPayload(payload);
    } catch (error) {
      console.error('Contact submission error:', error);

      setSubmitError(
        error.message ||
        'Unable to submit your message. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormValues(INITIAL_CONTACT_FORM);
    setErrors({});
    setSubmitError('');
    setSubmittedPayload(null);
  };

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
            fill="url(#contact-organic-gradient)"
            opacity="0.35"
          />

          <defs>
            <linearGradient
              id="contact-organic-gradient"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Heading */}
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs sm:text-sm font-semibold tracking-wide">
            <MessageSquare className="w-4 h-4" />
            <span>Contact & Feedback</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Share Feedback on{' '}
            <span className="text-brand-800">SleepWise AI</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Have thoughts on the student sleep assessment, insights dashboard,
            or overall experience? Use the feedback form below to share your
            questions, suggestions, and feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 sm:p-8">

              {submittedPayload ? (
                <div className="space-y-6">

                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF5EF] text-brand-800 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>

                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-[11px] font-semibold mb-1">
                        Successfully Submitted
                      </span>

                      <h2 className="text-2xl font-extrabold text-gray-900">
                        Thank You for Your Feedback!
                      </h2>

                      <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                        Thank you,{' '}
                        <span className="font-semibold text-gray-900">
                          {submittedPayload.name}
                        </span>
                        . Your message has been successfully saved.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-sage-50/80 border border-emerald-100 p-5 space-y-2.5 text-sm">

                    <div className="flex flex-wrap justify-between gap-2 border-b border-emerald-100 pb-2">
                      <span className="text-xs font-medium text-gray-500">
                        From
                      </span>

                      <span className="font-semibold text-gray-900">
                        {submittedPayload.name} ({submittedPayload.email})
                      </span>
                    </div>

                    <div className="flex flex-wrap justify-between gap-2 border-b border-emerald-100 pb-2">
                      <span className="text-xs font-medium text-gray-500">
                        Subject
                      </span>

                      <span className="font-semibold text-gray-900">
                        {submittedPayload.subject}
                      </span>
                    </div>

                    <div className="pt-1">
                      <p className="text-xs font-medium text-gray-500 mb-1">
                        Message
                      </p>

                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {submittedPayload.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white font-semibold text-sm px-6 py-3 rounded-full shadow-pill transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Send Another Message</span>
                  </button>

                </div>
              ) : (

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >

                  {submitError && (
                    <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl p-3">
                      {submitError}
                    </p>
                  )}

                  <div className="pb-4 border-b border-emerald-100/70">
                    <h2 className="text-xl font-extrabold text-gray-900">
                      Send a Message
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                      All fields are required. You can pick a suggested topic
                      or type your own subject.
                    </p>
                  </div>

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-bold text-gray-900 mb-1.5"
                      >
                        Name <span className="text-brand-700">*</span>
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        value={formValues.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 rounded-2xl border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                          errors.name
                            ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/15'
                            : 'border-emerald-100/90 focus:border-brand-700 focus:ring-brand-700/15'
                        }`}
                      />

                      {errors.name && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-bold text-gray-900 mb-1.5"
                      >
                        Email <span className="text-brand-700">*</span>
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        value={formValues.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@university.edu"
                        className={`w-full px-4 py-3 rounded-2xl border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                          errors.email
                            ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/15'
                            : 'border-emerald-100/90 focus:border-brand-700 focus:ring-brand-700/15'
                        }`}
                      />

                      {errors.email && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-bold text-gray-900 mb-1.5"
                    >
                      Subject <span className="text-brand-700">*</span>
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      value={formValues.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="What is your message about?"
                      className={`w-full px-4 py-3 rounded-2xl border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                        errors.subject
                          ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/15'
                          : 'border-emerald-100/90 focus:border-brand-700 focus:ring-brand-700/15'
                      }`}
                    />

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {FEEDBACK_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleChange('subject', topic)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-sage-50 hover:bg-[#EAF5EF] text-gray-600 hover:text-brand-800 border border-emerald-100 transition"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>

                    {errors.subject && (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-bold text-gray-900 mb-1.5"
                    >
                      Message <span className="text-brand-700">*</span>
                    </label>

                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formValues.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share your feedback, question, or suggestion..."
                      className={`w-full px-4 py-3 rounded-2xl border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 transition resize-y ${
                        errors.message
                          ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/15'
                          : 'border-emerald-100/90 focus:border-brand-700 focus:ring-brand-700/15'
                      }`}
                    />

                    {errors.message && (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2.5 bg-brand-800 hover:bg-brand-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-pill transition-all duration-200"
                    >
                      <span>
                        {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                      </span>

                      <Send className="w-4 h-4" />
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

          {/* Side Guidance Cards */}
          <aside className="lg:col-span-5 space-y-5">

            {/* Helpful Feedback Areas */}
            <div className="bg-white rounded-3xl border border-emerald-100/80 shadow-card p-6 space-y-4">

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>

                <h2 className="text-base font-bold text-gray-900">
                  Helpful Feedback Areas
                </h2>
              </div>

              <ul className="space-y-2.5 text-sm text-gray-600">

                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-700 mt-2 shrink-0" />
                  <span>
                    Clarity of sleep assessment questions and student schedule options
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-700 mt-2 shrink-0" />
                  <span>
                    Readability of sleep duration and stress charts on Insights
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-700 mt-2 shrink-0" />
                  <span>
                    Suggestions for student-friendly sleep hygiene recommendations
                  </span>
                </li>

              </ul>
            </div>

            {/* Explore SleepWise AI */}
            <div className="bg-gradient-to-br from-brand-800 to-brand-900 text-white rounded-3xl p-6 shadow-card space-y-4">

              <h2 className="text-lg font-bold">
                Explore SleepWise AI
              </h2>

              <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                Want to learn more about the project goals or test the
                4-step student sleep check-in?
              </p>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onViewAbout}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full transition"
                >
                  <span>About Project</span>
                </button>
              </div>

            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

