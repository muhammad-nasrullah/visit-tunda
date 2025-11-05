import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { MapPin, Palmtree, Sun, Tent } from 'lucide-react';
import { attractionsData } from '../mock';

const icons = [MapPin, Palmtree, Sun, Tent];

const Attractions = () => {
  return (
    <section id="attractions" className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Daya Tarik
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Keindahan alam dan fasilitas yang membuat Pulau Tunda istimewa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {attractionsData.map((attraction, index) => {
            const IconComponent = icons[index];
            return (
              <Card 
                key={attraction.id} 
                className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
              >
                <CardHeader>
                  <div className="mb-3 flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full">
                      <IconComponent className="h-8 w-8 text-teal-600" />
                    </div>
                  </div>
                  <CardTitle className="text-xl text-center text-gray-900">
                    {attraction.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-gray-600">
                    {attraction.description}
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

export default Attractions;