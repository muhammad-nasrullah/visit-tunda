import React from 'react';
import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';
import { heroData } from '../mock';

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroData.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <h1 className="mb-4 text-6xl font-bold tracking-tight md:text-7xl lg:text-8xl animate-fade-in">
          {heroData.title}
        </h1>
        <p className="mb-2 text-2xl font-light md:text-3xl lg:text-4xl animate-fade-in-delay-1">
          {heroData.subtitle}
        </p>
        <p className="mb-8 max-w-2xl text-lg md:text-xl animate-fade-in-delay-2">
          {heroData.description}
        </p>
        <Button 
          size="lg" 
          className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg transition-all duration-300 hover:scale-105 animate-fade-in-delay-3"
          onClick={scrollToAbout}
        >
          Jelajahi Sekarang
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white opacity-70" />
      </div>
    </section>
  );
};

export default Hero;