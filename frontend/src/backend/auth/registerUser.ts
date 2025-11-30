import { supabase } from "../lib/supabase";

export interface RegisterForm {
  cin: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  gender: "male" | "female";
  address?: string | null;
  birth_date?: string | null; // yyyy-mm-dd
  password: string;
}

export async function registerUser(form: RegisterForm) {
  // --------------------------
  // 1️⃣ Validate required fields
  // --------------------------
  const requiredFields: (keyof RegisterForm)[] = [
    "cin",
    "first_name",
    "last_name",
    "email",
    "phone",
    "gender",
    "password",
  ];
  console.log(form);
  
  for (const field of requiredFields) {
    if (!form[field]) {
      throw new Error(`${field} is required`);
    }
  }

  if (!["male", "female"].includes(form.gender)) {
    throw new Error("Gender must be 'male' or 'female'");
  }

  // --------------------------
  // 2️⃣ Create Supabase Auth user
  // --------------------------
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: form.email,
    password: form.password,
  });

  if (authError) throw authError;

  const userId = authData.user?.id;
  if (!userId) throw new Error("No user ID returned from Supabase Auth.");

  // --------------------------
  // 3️⃣ Hash password for storage
  // --------------------------
  // --------------------------
  // 4️⃣ Prepare payload for insertion
  // Only include columns that exist in public.users
  // --------------------------
  const payload = {
    id: userId,
    cin: form.cin,
    first_name: form.first_name,
    last_name: form.last_name,
    email: form.email,
    phone: form.phone,
    gender: form.gender,
    address: form.address ?? null,
    birth_date: form.birth_date ?? null,
  };

  // --------------------------
  // 5️⃣ Insert into public.users
  // --------------------------
  const { error: insertError } = await supabase.from("users").insert(payload);

  if (insertError) {
    // The Auth user will remain; cannot delete from frontend
    throw insertError;
  }

  return {
    authUser: authData.user,
    message: "Registration successful",
  };
}
