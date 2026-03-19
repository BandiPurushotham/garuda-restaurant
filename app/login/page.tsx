"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function handleLogin() {
    function showMessage(text: string) {
  setMessage(text);
  setTimeout(() => setMessage(""), 3000);
}

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    showMessage("Account not found. Please register.");
    router.push("/signup");
    return;
  }

  // 🔥 CHECK PROFILE
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", data.user.id)
    .maybeSingle();

  // 🔥 CREATE PROFILE IF NOT EXISTS
  if (!profile) {
  const { error: insertError } = await supabase
    .from("profiles")
    .insert([
      {
        id: data.user.id,
        email: data.user.email,
        role: "user",
      },
    ]);

  console.log("PROFILE INSERT ERROR:", insertError);
}

  showMessage("Login successful!");
  setTimeout(() => router.push("/"), 1000);
}

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        {message && (
  <div className="fixed top-4 right-4 bg-black text-white px-4 py-2 rounded shadow z-50">
    {message}
  </div>
)}

      <div className="bg-white p-6 rounded shadow w-80 space-y-4">

        <h2 className="text-2xl font-bold text-black text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded text-black"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded text-black"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
        >
          Login
        </button>

        {/* 🔗 REGISTER LINK */}
        <p className="text-center text-gray-700 mt-4">
          New user?{" "}
          <Link
            href="/signup"
            className="text-blue-600 font-semibold text-lg"
          >
            Register here
          </Link>
        </p>

      </div>

    </div>
  );
}