'use client';
import { Card, CardContent } from '../../components/ui/card';
import { StatCard } from '../../components/StatCard';
import { useHospitalData } from '../../constants/hospitalData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Award, Users, Heart, Shield, Target, Eye } from 'lucide-react';

export default function page() {
      const { loading, services, doctors, stats, contactInfo } = useHospitalData();

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About HealthCare Plus</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated to providing exceptional healthcare services with compassion, innovation, and excellence since 1985
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="HealthCare Plus Hospital"
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide comprehensive, compassionate healthcare services that improve the health and well-being of our community through clinical excellence, innovation, and personalized care.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading healthcare provider in our region, recognized for our commitment to patient safety, clinical excellence, and innovative treatments that transform lives.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Our Values</h3>
              <p className="text-gray-600">
                Compassion, integrity, excellence, innovation, and respect guide everything we do. We treat every patient with dignity and provide care that we would want for our own families.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* History Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our History</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 1985, HealthCare Plus began as a small community clinic with a vision to provide accessible, 
                high-quality healthcare to our local community. Over the past four decades, we have grown into a 
                comprehensive medical center while maintaining our commitment to personalized patient care.
              </p>
              <p>
                Our journey has been marked by continuous expansion and innovation. In 1995, we opened our first 
                specialized cardiac unit. By 2005, we had established our state-of-the-art emergency department, 
                and in 2015, we launched our cutting-edge cancer treatment center.
              </p>
              <p>
                Today, HealthCare Plus stands as a beacon of medical excellence, serving over 100,000 patients 
                annually with a team of more than 150 healthcare professionals across 25 medical specialties.
              </p>
            </div>
          </div>
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Hospital history"
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Johnson",
                title: "Chief Executive Officer",
                bio: "30+ years of healthcare leadership experience",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
              },
              {
                name: "Dr. Michael Chen",
                title: "Chief Medical Officer",
                bio: "Board-certified physician with expertise in internal medicine",
                image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
              },
              {
                name: "Jennifer Martinez",
                title: "Chief Nursing Officer",
                bio: "Registered nurse with 25+ years of clinical and administrative experience",
                image: "https://images.unsplash.com/photo-1594824047118-7c7b3e43af6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
              }
            ].map((leader, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <ImageWithFallback
                    src={leader.image}
                    alt={leader.name}
                    className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">{leader.name}</h3>
                  <p className="text-blue-600 font-medium mb-2">{leader.title}</p>
                  <p className="text-gray-600">{leader.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Accreditations */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Accreditations & Awards</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Joint Commission Accredited",
                description: "Gold Seal of Approval for quality and safety"
              },
              {
                icon: Shield,
                title: "Magnet Recognition",
                description: "Excellence in nursing services and patient care"
              },
              {
                icon: Users,
                title: "Top Employer",
                description: "Recognized as a top healthcare employer in the region"
              },
              {
                icon: Heart,
                title: "Patient Safety Excellence",
                description: "Award for outstanding patient safety practices"
              }
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Commitment */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Commitment to the Community</h2>
            <p className="text-gray-600 text-lg mb-6 max-w-4xl mx-auto">
              At HealthCare Plus, we believe in giving back to the community that has supported us for nearly four decades. 
              Through our community health programs, free health screenings, educational seminars, and charitable care initiatives, 
              we strive to improve the overall health and well-being of our neighbors.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-2xl font-bold text-blue-600">$2.5M</h3>
                <p className="text-gray-600">Annual Community Benefit</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-600">15,000+</h3>
                <p className="text-gray-600">Free Health Screenings</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-600">50+</h3>
                <p className="text-gray-600">Community Programs</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}