import React from 'react';
import { Brain, BarChart3, Heart, GraduationCap } from 'lucide-react';

const features = [
  {
    id: 'ai-prediction',
    title: 'AI Prediction',
    description: 'Detect likely sleep conditions',
    icon: Brain,
  },
  {
    id: 'personalised-insights',
    title: 'Personalised Insights',
    description: 'Understand your sleep patterns',
    icon: BarChart3,
  },
  {
    id: 'practical-recommendations',
    title: 'Practical Recommendations',
    description: 'Get evidence-based tips for better sleep',
    icon: Heart,
  },
  {
    id: 'student-centred',
    title: 'Student-Centred',
    description: 'Designed for university students',
    icon: GraduationCap,
  },
];

export default function FeatureCards() {
  return (
    <section className="relative z-10 -mt-4 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.id}
                className="group bg-white rounded-2xl p-6 border border-emerald-100/70 shadow-card hover:shadow-card-hover hover:border-emerald-200 transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center text-center sm:items-start sm:text-left"
              >
                {/* Feature Icon with soft green background */}
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-800 flex items-center justify-center mb-4 group-hover:bg-brand-800 group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-6 h-6 stroke-[1.8]" />
                </div>

                {/* Card Title */}
                <h3 className="text-base font-bold text-gray-900 tracking-tight mb-1.5">
                  {feature.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
