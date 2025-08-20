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

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description: "Advanced heart care with state-of-the-art technology and experienced cardiologists."
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Comprehensive neurological care for brain and nervous system disorders."
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Specialized healthcare for infants, children, and adolescents."
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Expert treatment for bone, joint, and muscle conditions and injuries."
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description: "Complete eye care services from routine exams to complex surgeries."
  },
  {
    icon: Stethoscope,
    title: "Internal Medicine",
    description: "Primary care and management of adult diseases and health conditions."
  },
  {
    icon: Activity,
    title: "Emergency Medicine",
    description: "24/7 emergency care for urgent medical conditions and trauma."
  },
  {
    icon: Shield,
    title: "Preventive Care",
    description: "Health screenings, vaccinations, and wellness programs."
  }
];

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    experience: "15 years",
    education: "MD - Harvard Medical School",
    description: "Experienced cardiologist specializing in interventional cardiology and heart disease prevention.",
    image: "https://images.unsplash.com/photo-1655913197756-fbcf99b273cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBzdGV0aG9zY29wZSUyMG1lZGljYWx8ZW58MXx8fHwxNzU1MzI3OTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    experience: "12 years",
    education: "MD - Johns Hopkins University",
    description: "Board-certified neurologist with expertise in stroke care and neurodegenerative diseases.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGhvc3BpdGFsfGVufDF8fHx8MTc1NTMyMTg3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrician",
    experience: "10 years",
    education: "MD - Stanford Medical School",
    description: "Dedicated pediatrician providing comprehensive care for children from infancy through adolescence.",
    image: "https://images.unsplash.com/photo-1723513198534-c3cd2e033815?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGVtZXJnZW5jeSUyMHJvb218ZW58MXx8fHwxNzU1MzQ2MjUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 4,
    name: "Dr. David Thompson",
    specialty: "Orthopedic Surgeon",
    experience: "18 years",
    education: "MD - Mayo Clinic",
    description: "Skilled orthopedic surgeon specializing in joint replacement and sports medicine.",
    image: "https://images.unsplash.com/photo-1655913197756-fbcf99b273cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBzdGV0aG9zY29wZSUyMG1lZGljYWx8ZW58MXx8fHwxNzU1MzI3OTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 5,
    name: "Dr. Lisa Wang",
    specialty: "Ophthalmologist",
    experience: "14 years",
    education: "MD - University of Pennsylvania",
    description: "Expert ophthalmologist providing comprehensive eye care and surgical treatments.",
    image: "https://images.unsplash.com/photo-1655913197756-fbcf99b273cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBzdGV0aG9zY29wZSUyMG1lZGljYWx8ZW58MXx8fHwxNzU1MzI3OTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 6,
    name: "Dr. Robert Kumar",
    specialty: "Internal Medicine",
    experience: "16 years",
    education: "MD - Columbia University",
    description: "Primary care physician focused on preventive medicine and chronic disease management.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGhvc3BpdGFsfGVufDF8fHx8MTc1NTMyMTg3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

const stats = [
  {
    icon: Users,
    number: "50,000+",
    label: "Patients Treated"
  },
  {
    icon: Award,
    number: "25+",
    label: "Awards Won"
  },
  {
    icon: Building,
    number: "15+",
    label: "Departments"
  },
  {
    icon: Heart,
    number: "99%",
    label: "Success Rate"
  }
];

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["Main: (555) 123-4567", "Emergency: (555) 911-HELP"]
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@healthcareplus.com", "appointments@healthcareplus.com"]
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Healthcare Blvd", "Medical Center, State 12345"]
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Mon-Fri: 8:00 AM - 5:00 PM", "Sat: 9:00 AM - 1:00 PM", "Sun: Closed"]
  }
];

export const hospitalData = {
  services,
  doctors,
  stats,
  contactInfo
};

// Also export individual arrays for backward compatibility
export { services, doctors, stats, contactInfo };