'use client';
import Link from 'next/link';
import { useHospitalData } from '../../../constants/hospitalData';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Card, CardContent } from '../../../components/ui/card';
import { ArrowLeft, MapPin, Phone, Mail, Clock, Award, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from '../../../components/figma/ImageWithFallback';

export default function DoctorDetailsPage({params}) {
      const { loading, services, doctors, stats, contactInfo } = useHospitalData();

  const {id} = params
  const doctorIndex = parseInt(id || '0');
  const doctor = doctors[doctorIndex % doctors.length];

  if (!doctor) {
    return (
      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Doctor Not Found</h1>
          <Link href="/doctors">
            <Button>Back to Doctors</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link href="/doctors" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Doctors
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Doctor Header */}
            <div className="flex flex-col md:flex-row gap-8 mb-12">
              <div className="w-64 h-64 mx-auto md:mx-0 flex-shrink-0">
                <ImageWithFallback
                  src={doctor.imgUrl}
                  alt={doctor.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{doctor.name}</h1>
                <Badge variant="secondary" className="mb-4">{doctor.specialty}</Badge>
                <p className="text-gray-600 mb-6">{doctor.description}</p>
                <div className="flex flex-wrap gap-4">
                  <Link href={`/doctors/${id}/book`}>
                    <Button>Book Appointment</Button>
                  </Link>
                  <Button variant="outline">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Office
                  </Button>
                </div>
              </div>
            </div>

            {/* About Section */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">About Dr. {doctor.name.split(' ').pop()}</h2>
                <p className="text-gray-600 mb-6">
                  Dr. {doctor.name.split(' ').pop()} is a highly experienced {doctor.specialty.toLowerCase()} with over 15 years of practice. 
                  Known for providing compassionate, patient-centered care, Dr. {doctor.name.split(' ').pop()} utilizes the latest medical 
                  technologies and evidence-based treatments to ensure the best possible outcomes for patients.
                </p>
                <p className="text-gray-600">
                  Committed to continuous learning and medical excellence, Dr. {doctor.name.split(' ').pop()} regularly participates in 
                  medical conferences and research to stay at the forefront of medical advancements in {doctor.specialty.toLowerCase()}.
                </p>
              </CardContent>
            </Card>

            {/* Education & Credentials */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <GraduationCap className="h-6 w-6" />
                  Education & Credentials
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold">Medical Degree</h3>
                    <p className="text-gray-600">Harvard Medical School - Doctor of Medicine (MD)</p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Residency</h3>
                    <p className="text-gray-600">{doctor.specialty} - Johns Hopkins Hospital</p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Board Certification</h3>
                    <p className="text-gray-600">American Board of {doctor.specialty}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold">Fellowship</h3>
                    <p className="text-gray-600">Advanced {doctor.specialty} - Mayo Clinic</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specialties & Services */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Specialties & Services</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Treatment Areas</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Comprehensive {doctor.specialty.toLowerCase()} care</li>
                      <li>• Preventive medicine</li>
                      <li>• Diagnostic procedures</li>
                      <li>• Treatment planning</li>
                      <li>• Patient education</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Procedures</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Routine examinations</li>
                      <li>• Specialized consultations</li>
                      <li>• Minor procedures</li>
                      <li>• Follow-up care</li>
                      <li>• Second opinions</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Information */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Office Phone</p>
                      <p className="text-gray-600">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">office@healthcareplus.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-gray-600">123 Healthcare Blvd<br />Medical Center, Floor 3</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Office Hours
                </h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-gray-600">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-gray-600">9:00 AM - 1:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-gray-600">Closed</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Emergency appointments available outside regular hours
                </p>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link href="/booking" className="block">
                    <Button className="w-full">Book Appointment</Button>
                  </Link>
                  <Button variant="outline" className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Office
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}