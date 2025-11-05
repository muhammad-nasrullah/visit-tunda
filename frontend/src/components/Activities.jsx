import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Waves, Anchor, Fish } from 'lucide-react';
import { activitiesData } from '../mock';

const iconMap = {
  waves: Waves,
  anchor: Anchor,
  fish: Fish
};

const Activities = () => {
  return (
    <section id="activities" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Aktivitas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Berbagai aktivitas menarik yang dapat Anda nikmati di Pulau Tunda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activitiesData.map((activity) => {
            const IconComponent = iconMap[activity.icon];
            return (
              <Card 
                key={activity.id} 
                className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={activity.image} 
                    alt={activity.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-3 bg-white/90 rounded-full">
                      <IconComponent className="h-6 w-6 text-teal-600" />
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">{activity.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {activity.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Activities;