import React from 'react';
import { Card, CardContent } from './ui/card';
import { Palmtree, Map, Waves, Anchor } from 'lucide-react';
import { aboutData } from '../mock';

const iconMap = {
  island: Palmtree,
  map: Map,
  coral: Waves,
  dive: Anchor
};

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {aboutData.title}
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            {aboutData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {aboutData.stats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon];
            return (
              <Card 
                key={index} 
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-teal-100 rounded-full">
                      <IconComponent className="h-8 w-8 text-teal-600" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-teal-600 mb-2">{stat.value}</h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;