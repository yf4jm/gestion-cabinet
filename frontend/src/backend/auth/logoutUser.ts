import { supabase } from "../lib/supabase";

export async function logoutUser() {
  const { error } = await supabase.auth.signOut();
  console.log("User logged out");
  
  if (error) throw error;
}
