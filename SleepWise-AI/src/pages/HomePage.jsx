import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeatureCards from '../components/home/FeatureCards';

export default function HomePage({ onStartAssessment, onLearnMore }) {
  return (
    <main className="min-h-[calc(100vh-160px)] flex flex-col justify-between">
      <div>
        {/* Hero Section matching mockup */}
        <HeroSection 
          onStartAssessment={onStartAssessment}
          onLearnMore={onLearnMore}
        />

        {/* 4 Feature Highlights matching mockup */}
        <FeatureCards />
      </div>
    </main>
  );
}
