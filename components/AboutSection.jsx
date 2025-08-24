'use client';
import { StatCard } from './StatCard';
import { useHospitalData } from '../constants/hospitalData';

export function AboutSection() {
      const { loading, services, doctors, stats, contactInfo } = useHospitalData();

  return (
    <section id="about" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-800">
              About MediCare Hospital
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              For over 15 years, MediCare Hospital has been a trusted healthcare provider 
              in our community. We combine cutting-edge medical technology with compassionate 
              care to deliver exceptional health services.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our mission is to provide accessible, high-quality healthcare to all patients 
              while maintaining the highest standards of medical excellence and patient safety.
            </p>
            
            {/* Mission Points */}
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <p className="text-gray-700">State-of-the-art medical equipment and facilities</p>
              </div>
              <div className="flex items-start">
                <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <p className="text-gray-700">Highly qualified and experienced medical staff</p>
              </div>
              <div className="flex items-start">
                <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <p className="text-gray-700">Patient-centered approach to healthcare</p>
              </div>
              <div className="flex items-start">
                <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <p className="text-gray-700">24/7 emergency services and critical care</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                icon={stat.icon}
                number={stat.number}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}