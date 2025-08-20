import { ServiceCard } from '../../components/ServiceCard';
import { hospitalData } from '../../constants/hospitalData';
import { 
  Heart, 
  Brain, 
  Baby, 
  Bone, 
  Eye, 
  Stethoscope,
  Activity,
  Shield,
  Award,
  Users,
  Building,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';

export default function Page() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Medical Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive healthcare services with state-of-the-art facilities and experienced medical professionals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {hospitalData.services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Emergency Services Banner */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-red-800 mb-4">24/7 Emergency Services</h2>
          <p className="text-red-700 mb-6">
            Our emergency department is always ready to provide immediate medical care when you need it most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white p-4 rounded-lg border border-red-200">
              <h3 className="font-bold text-red-800">Emergency Hotline</h3>
              <p className="text-red-600">(555) 911-HELP</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-red-200">
              <h3 className="font-bold text-red-800">Location</h3>
              <p className="text-red-600">123 Healthcare Blvd</p>
            </div>
          </div>
        </div>

        {/* Why Choose Our Services */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Advanced Technology</h3>
              <p className="text-gray-600">State-of-the-art medical equipment and cutting-edge treatment methods</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👨‍⚕️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Medical Team</h3>
              <p className="text-gray-600">Board-certified physicians with years of experience and specialized training</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💙</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Patient-Centered Care</h3>
              <p className="text-gray-600">Personalized treatment plans focused on your individual health needs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}