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
