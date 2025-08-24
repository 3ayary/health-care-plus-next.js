"use client";

import { useEffect, useState } from "react";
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
} from "lucide-react";



import { getDoctors , getDoctorNameById } from "../lib/services/doctorService";

export  function useHospitalData() {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState([]);





 


  
  // جلب الدكاترة من Supabase
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data || []);
      } catch (err) {
        console.error("Error fetching doctors:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);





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

  return {
    loading,
    services,
    doctors,
    stats,
    contactInfo,
  };
}
