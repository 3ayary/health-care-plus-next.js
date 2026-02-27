// services/appointmentServices.js
import { supabase } from "@/lib/supabaseClient";

// ➕ إضافة ميعاد جديد
export async function addAppointment(appointmentData) {
  const { data, error } = await supabase
    .from("appointments")
    .insert([appointmentData]);

  if (error) throw error;
  return data;
}

// 📋 جلب كل المواعيد
export async function getAppointments() {
  const { data, error } = await supabase.from("appointments").select("*");

  if (error) throw error;
  return data;
}

// 📌 جلب مواعيد دكتور محدد
export async function getAppointmentsByDoctor(doctorId) {
  const { data, error } = await supabase
    .from("appointments")
    .select("*")
    .eq("doctorId", doctorId);

  if (error) throw error;
  return data;
}


export async function updateAppointment(id, updatedFields) {
  // لا تبعت الـ id داخل الـ payload
  const payload = { ...updatedFields };
  delete payload.id;

  const { data, error } = await supabase
    .from("appointments")
    .update(payload)
    .eq("id", id)       // تأكد إن id صحيح
    .select()
    .maybeSingle();     // 👈 تجنّب 406 لو رجع 0 صفوف

  if (error) throw error;

  // لو رجع 0 صفوف: إمّا الـ id مش موجود، أو RLS مانع التحديث
  if (!data) {
    throw new Error("No row updated (wrong id or blocked by RLS policy).");
  }

  return data; // object
}




