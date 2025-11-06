import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import bcrypt from "bcryptjs";

export const useAdminAuth = () => {
  const [admin, setAdmin] = useState<{ email: string } | null>(null);

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase
      .from("admin_users")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !data) return { error: "Admin not found" };

    const isValid = await bcrypt.compare(password, data.password);
    if (!isValid) return { error: "Invalid password" };

    setAdmin({ email: data.email });
    return { admin: { email: data.email } };
  };

  const logout = () => setAdmin(null);

  return { admin, login, logout };
};
