"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import {
  Calendar,
  Clock,
  ArrowLeft,
  User,
  Phone,
  Mail,
  FileText,
} from "lucide-react";
import { useHospitalData } from "../../../../constants/hospitalData";
import { toast } from "sonner";
import { getDoctorNameById } from "../../../../lib/services/doctorService";
import { addAppointment } from "../../../../lib/services/appointmentService";

export default function Page() {
  const { id } = useParams();


  const { loading, services, doctors, stats, contactInfo, fetchDoctorData } =
    useHospitalData();


  const [selectedDoctor, setSelectedDoctor] = useState(""); // حالة لتخزين الطبيب المحدد

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const data = await getDoctorNameById(id);
        setSelectedDoctor(data || ""); // تأكد من تعيين قيمة افتراضية إذا لم يتم العثور على اسم
      } catch (err) {
        console.error("Error fetching doctor name:", err.message);
      }
    };
    fetchDoctorData();
  }, [id]);


  const [formData, setFormData] = useState({
    patientName: "",
    date: "",
    doctor_id: id || "",
    time: "",
    status: "pending",
    phone: "",
    notes: "",
  });

  const timeSlots = [
    "8:00 AM",
    "8:30 AM",
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
  ];

  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "Aetna",
    "Cigna",
    "UnitedHealth",
    "Medicare",
    "Medicaid",
    "Kaiser Permanente",
    "Humana",
    "Self-Pay",
    "Other",
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.patientName || !formData.phone) {
    toast.error("Please fill in all required fields");
    return;
  }

  try {
    // 👇 نضيف الموعد في قاعدة البيانات
    const inserted = await addAppointment(formData);
    console.log("Inserted appointment:", inserted);

    toast.success(
      "Appointment request submitted successfully! We will contact you within 24 hours to confirm your appointment."
    );

    // Reset form
    setFormData({
      patientName: "",
      doctor_id: id || "",
      date: "",
      time: "",
      status: "pending",
      phone: "",
      notes: "",
    });
  } catch (error) {
    console.error("Error inserting appointment:", error.message);
    toast.error("Something went wrong while booking the appointment!");
  }
};

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link
          href={`/doctors/${id}`}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Book an Appointment
          </h1>
          <p className="text-xl text-gray-600">
            Schedule your visit with our experienced medical professionals
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Appointment Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Personal Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="patientName">Name *</Label>
                        <Input
                          id="patientName"
                          value={formData.patientName}
                          onChange={(e) =>
                            handleInputChange("patientName", e.target.value)
                          }
                          required
                        />
                      </div>
                      
                 
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          required
                        />
                      </div>
                     
                    
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Appointment Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="doctor">Preferred Doctor</Label>
                        <Select
                          value={selectedDoctor.name}
                                                    
                          disabled
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a doctor" />
                          </SelectTrigger>
                          <SelectContent>
                            {doctors.map((doctor, index) => (
                              <SelectItem key={index} value={doctor.name}>
                                {doctor.name} - {doctor.specialty}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                     
                      <div>
                        <Label htmlFor="date">Preferred Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) =>
                            handleInputChange("date", e.target.value)
                          }
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>
                      <div>
                        <Label htmlFor="time">Preferred Time</Label>
                        <Select
                          value={formData.time}
                          onValueChange={(value) =>
                            handleInputChange("time", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a time" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Additional Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="notes">Reason for Visit</Label>
                        <Textarea
                          id="notes"
                          placeholder="Please describe the reason for your visit..."
                          value={formData.notes}
                          onChange={(e) =>
                            handleInputChange("notes", e.target.value)
                          }
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Appointment Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Information */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium">Appointment Line</p>
                    <p className="text-gray-600">(555) 123-APPT</p>
                  </div>
                  <div>
                    <p className="font-medium">Emergency Line</p>
                    <p className="text-gray-600">(555) 911-HELP</p>
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600">
                      appointments@healthcareplus.com
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Office Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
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
                </CardContent>
              </Card>

              {/* Important Notes */}
              <Card>
                <CardHeader>
                  <CardTitle>Important Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>
                      • Please arrive 15 minutes early for your appointment
                    </li>
                    <li>• Bring a valid photo ID and insurance card</li>
                    <li>• We will confirm your appointment within 24 hours</li>
                    <li>• Cancellations require 24-hour notice</li>
                    <li>
                      • For urgent medical needs, please call our emergency line
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
