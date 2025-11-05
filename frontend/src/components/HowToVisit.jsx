import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Car, Ship, MapPin, CheckCircle } from 'lucide-react';
import { howToVisitData } from '../mock';

const iconMap = {
  car: Car,
  ship: Ship,
  'map-pin': MapPin
};

const HowToVisit = () => {
  return (
    <section id="how-to-visit" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {howToVisitData.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Panduan lengkap untuk mencapai Pulau Tunda
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {howToVisitData.steps.map((step, index) => {
            const IconComponent = iconMap[step.icon];
            return (
              <div key={step.id} className="relative">
                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white h-full">
                  <CardHeader>
                    <div className="mb-4 flex justify-center">
                      <div className="relative">
                        <div className="p-5 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full shadow-lg">
                          <IconComponent className="h-10 w-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold shadow-md">
                          {index + 1}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-2xl text-center text-gray-900">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                {index < howToVisitData.steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-teal-300"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Facilities */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 shadow-inner">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Fasilitas yang Tersedia
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {howToVisitData.facilities.map((facility, index) => (
              <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <CheckCircle className="h-6 w-6 text-teal-600 flex-shrink-0" />
                <span className="text-gray-700">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToVisit;