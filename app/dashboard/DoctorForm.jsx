"use client";

import { useState, useEffect } from "react";

import { Button } from "../../components/ui/button";

import { Input } from "../../components/ui/input";

import { Label } from "../../components/ui/label";

import { Textarea } from "../../components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

import { supabase } from "@/lib/supabaseClient";

import { addDoctor, updateDoctor } from "@/lib/services/doctorService";

export function DoctorForm({ doctor, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    experience: "",
    education: "",
    imgUrl: "",
    description: "",
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    if (doctor) {
      setFormData((prev) => ({
        ...prev, // ✅ احتفظ بالقيم الحالية اللي غيرتها
        name: doctor.name || "",
        specialty: doctor.specialty || prev.specialty, // ✅ ما تغيرش لو فيه قيمة
        experience: doctor.experience || "",
        education: doctor.education || "",
        imgUrl: doctor.imgUrl || "",
        description: doctor.description || "",
      }));
    }
  }, [doctor]);

  // Clear errors when data changes
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const handleImageUpload = async (e) => {
    try {
      setUploading(true);
      setErrors({ ...errors, imgUrl: null });
      const file = e.target.files[0];
      if (!file) return;
      // Check file type
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        setErrors({ ...errors, imgUrl: "Only JPEG, PNG, WEBP files allowed" });
        return;
      }
      // Check file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, imgUrl: "File size must be less than 5MB" });
        return;
      }
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random()
        .toString(36)
        .substring(7)}.${fileExt}`;
      const filePath = `profile-images/${fileName}`;
      const { error: uploadError } = await supabase.storage
        .from("doctors")
        .upload(filePath, file);
      if (uploadError) throw uploadError;
      const {
        data: { publicUrl },
      } = supabase.storage.from("doctors").getPublicUrl(filePath);
      setFormData((prev) => ({ ...prev, imgUrl: publicUrl }));
    } catch (err) {
      console.error("Upload error:", err);
      setErrors({ ...errors, imgUrl: `Image upload failed: ${err.message}` });
    } finally {
      setUploading(false);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let data;
      if (doctor?.id) {
        // ✅ Update
        data = await updateDoctor(doctor.id, formData);
      } else {
        // ✅ Add
        data = await addDoctor(formData);
      }

      // Clear form after successful add
      if (!doctor) {
        setFormData({
          name: "",
          specialty: "",
          experience: "",
          education: "",
          imgUrl: "",
          description: "",
        });
      }

      onSubmit(data); // بيرجع Object واحد للـ parent
    } catch (err) {
      console.error("Database error:", err);
      const errorMessage = err.message || "Database error occurred";
      setErrors({ submit: errorMessage });
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (updatedFields) => {
    try {
      // Only the changed fields will be updated in the database
      const updatedDoctor = await updateDoctor(doctor.id, updatedFields);

      // Update local state with the returned data
      setDoctor((prevDoctor) => ({
        ...prevDoctor,
        ...updatedDoctor,
      }));
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  const specialties = [
    "Cardiologist",
    "Pediatrician",
    "Orthopedic Surgeon",
    "Dermatologist",
    "Neurologist",
    "Psychiatrist",
    "General Practitioner",
    "Emergency Medicine",
    "Internal Medicine",
    "Gynecologist",
  ];
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 max-h-96 overflow-y-auto"
    >
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div>
        <Label htmlFor="specialization">Specialization</Label>
        <Select
          value={formData.specialty}
          onValueChange={(value) =>
            setFormData({ ...formData, specialty: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select specialization" />
          </SelectTrigger>
          <SelectContent>
            {specialties.map((spec) => (
              <SelectItem key={spec} value={spec}>
                {spec}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="experience">Experience</Label>
        <Input
          id="experience"
          value={formData.experience}
          onChange={(e) =>
            setFormData({ ...formData, experience: e.target.value })
          }
          placeholder="e.g., 15 years"
          required
        />
      </div>
      <div>
        <Label htmlFor="education">Education</Label>
        <Input
          id="education"
          value={formData.education}
          onChange={(e) =>
            setFormData({ ...formData, education: e.target.value })
          }
          placeholder="e.g., Harvard Medical School"
          required
        />
      </div>
      <div>
        <Label htmlFor="imageUpload">Profile Image</Label>
        <Input
          id="imageUpload"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          disabled={uploading}
        />
        {formData.imgUrl && (
          <img
            src={formData.imgUrl}
            alt="Preview"
            className="mt-2 w-20 h-20 rounded-full object-cover"
          />
        )}
      </div>
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Brief description of the doctor's expertise and background"
          rows={3}
          required
        />
      </div>
      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{doctor ? "Update" : "Add"} Doctor</Button>
      </div>
    </form>
  );
}
