import { useState, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { useHospitalData } from "../../constants/hospitalData";
import { updateAppointment } from "@/lib/services/appointmentService";

export function AppointmentForm({
  appointment,
  onCancel,
  defaultDoctor,
}) {
  const {doctors } = useHospitalData();

  const doctorName = defaultDoctor.name || "";

  const [formData, setFormData] = useState({
    patientName: "",
    doctor_id: "",
    date: "",
    time: "",
    status: "pending",
    phone: "",
  });

  useEffect(() => {
    if (appointment) {
      setFormData({
        patientName: appointment.patientName || "",
        doctorName: appointment.doctorName || "",
        date: appointment.date || "",
        time: appointment.time || "",
        status: appointment.status || "pending",
        phone: appointment.phone || "",
      });
    }
  }, [appointment]);

  // 🟢 هنا التعديل فقط
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updated = await updateAppointment(appointment.id, formData);
      console.log("Appointment updated:", updated);
      toast.success("Appointment updated successfully!");
    } catch (err) {
      console.error("Error updating appointment:", err.message);
    }
  };


  const doctorsList = doctors.map((doc) => doc.name);

console.log(doctorsList.name);


  const handleEditappointments = async (updatedDoctor) => {
    const doctor = await updateDoctor(updatedDoctor.id, updatedDoctor);
    setDoctors(doctors.map(d => d.id === doctor.id ? doctor : d));
    setEditingDoctor(null);
    setIsDialogOpen(false);
    toast.success("Doctor updated successfully");
  };
  
  console.log(doctorsList);
  return (
    <form onSubmit={handleUpdate} className="space-y-4">
      <div>
        <Label htmlFor="patientName">Patient Name</Label>
        <Input
          id="patientName"
          value={formData.patientName}
          onChange={(e) =>
            setFormData({ ...formData, patientName: e.target.value })
          }
          required
        />
      </div>
{/*  هو ده اللي عامل المصايب كلها لما تفوقله ابقي اركز ظبطه
      <div>
        <Label htmlFor="doctorName">Doctor</Label>
        <Select
          value={formData.doctor_id}
          onValueChange={(value) =>
            setFormData({ ...formData, doctor_id: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a doctor" />
          </SelectTrigger>
          <SelectContent>
            {doctorsList.map((doctor) => (
              <SelectItem key={doctor} value={doctor}>
                {doctor}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div> */}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="time">Time</Label>
          <Input
            id="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            placeholder="e.g., 10:00 AM"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value) => setFormData({ ...formData, status: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+1 (555) 123-4567"
          required
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {appointment ? "Update" : "Add"} Appointment
        </Button>
      </div>
    </form>
  );
}
