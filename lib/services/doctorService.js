// lib/services/doctorService.ts (أو .js)
import { supabase } from "@/lib/supabaseClient";

// GET all doctors
export async function getDoctors() {
  const { data, error } = await supabase
    .from("doctors")
    .select("*")
    .order("id", { ascending: true });
  if (error) throw error;
  return data;
}

export async function getDoctorNameById(doctorId) {
  const { data, error } = await supabase
    .from("doctors")        // your table name
    .select("*")         // only fetch name
    .eq("id", doctorId)     // match the id
    .single();              // because you expect only one row

  if (error) {
    console.error("Error fetching doctor name:", error.message);
    return null;
  }

  return data || null;
}




// ADD new doctor  ✅ منطقي نستخدم .single() هنا لأننا بنضيف صف واحد
export async function addDoctor(newDoctor) {
  const { data, error } = await supabase
    .from("doctors")
    .insert([newDoctor])
    .select()
    .single();
  if (error) throw error;
  return data; // object
}

// UPDATE doctor by id (only changed fields)
export async function updateDoctor(id, updatedFields) {
  // لا تبعت الـ id داخل الـ payload
  const payload = { ...updatedFields };
  delete payload.id;

  const { data, error } = await supabase
    .from("doctors")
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

// DELETE doctor by id
export async function deleteDoctor(id) {
  const { data, error } = await supabase
    .from("doctors")
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();     // 👈 برضه علشان ما يطلعش 406 لو مفيش صف

  if (error) throw error;

  if (!data) {
    throw new Error("No row deleted (wrong id or blocked by RLS policy).");
  }

  return data; // object
}
