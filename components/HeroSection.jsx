import { Button } from './ui/button';
import { Calendar, Clock, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section id="home" className="relative py-20 lg:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1719934398679-d764c1410770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwbW9kZXJufGVufDF8fHx8MTc1NTI0ODcyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern hospital building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl mb-6">
            Your Health is Our Priority
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Providing exceptional healthcare services with compassion, innovation, and excellence. 
            We're here for you 24/7.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Book Appointment
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Emergency Services
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex items-center justify-center">
              <Calendar className="w-8 h-8 mr-3 text-blue-300" />
              <div className="text-left">
                <div className="text-2xl">24/7</div>
                <div className="text-blue-200">Emergency Care</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Shield className="w-8 h-8 mr-3 text-blue-300" />
              <div className="text-left">
                <div className="text-2xl">50+</div>
                <div className="text-blue-200">Medical Experts</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Clock className="w-8 h-8 mr-3 text-blue-300" />
              <div className="text-left">
                <div className="text-2xl">15+</div>
                <div className="text-blue-200">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}