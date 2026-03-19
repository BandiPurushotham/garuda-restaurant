"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [message, setMessage] = useState("");

 async function handleSignup() {
    function showMessage(text: string) {
  setMessage(text);
  setTimeout(() => setMessage(""), 3000);
    }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    setMessage(error.message);
    setTimeout(() => setMessage(""), 3000);
    return;
  }

  // ✅ AUTO LOGIN AFTER SIGNUP
  await supabase.auth.signInWithPassword({
    email,
    password,
  });

  setMessage("Account created!");
  setTimeout(() => router.push("/"), 1000);
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-6 rounded shadow w-80 space-y-4">

        <h2 className="text-2xl font-bold text-black text-center">
          Signup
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
          onClick={handleSignup}
          className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
        >
          Signup
        </button>

        {/* 👇 ADD THIS PART */}
        <p className="text-center text-gray-700 mt-4">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-600 font-semibold text-lg"
          >
            Login here
          </Link>
        </p>

      </div>

    </div>
  );
}