import { DoctorCard } from './DoctorCard';
import { hospitalData } from '../constants/hospitalData';

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            Meet Our Expert Doctors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of experienced medical professionals is dedicated to providing 
            you with the highest quality healthcare services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {hospitalData.doctors.slice(0, 4).map((doctor, index) => (
            <DoctorCard
              key={index}
              index={index}
              name={doctor.name}
              specialty={doctor.specialty}
              description={doctor.description}
              image={doctor.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}