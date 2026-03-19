"use client";


import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {

  const items = useCart((state) => state.items);
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getUser();
  }, []);

  async function getUser() {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setOpen(false);
    location.reload();
  }

  return (
    <nav className="w-full bg-black text-white px-4 py-3 flex items-center justify-between">

      {/* Logo */}
      <Link href="/">
        <h1 className="text-xl font-bold cursor-pointer">
          🦅 Garuda Restaurant
        </h1>
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Cart */}
        <Link
          href="/cart"
          className="bg-yellow-500 text-black px-3 py-1 rounded-lg font-semibold"
        >
          Cart ({items.length})
        </Link>

        {/* Profile */}
        <div className="relative">

          {/* Icon */}
          <div
            onClick={() => setOpen(!open)}
            className="w-9 h-9 flex items-center justify-center bg-white text-black rounded-full font-bold cursor-pointer"
          >
            {user ? user.email[0].toUpperCase() : "👤"}
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 bg-white text-black rounded shadow p-2 min-w-[140px] z-50">

              {!user && (
                <>
                  <Link
                    href="/login"
                    className="block px-3 py-2 hover:bg-gray-100"
                    onClick={() => setOpen(false)}
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    className="block px-3 py-2 hover:bg-gray-100"
                    onClick={() => setOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}

              {user && (
  <>
    <p className="px-3 py-2 text-sm text-gray-600">
      {user.email}
    </p>
                  <Link
                    href="/profile"
                    className="block px-3 py-2 hover:bg-gray-100"
                    onClick={() => setOpen(false)}
                  >
                    Orders
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </>
              )}

            </div>
          )}

        </div>

      </div>

    </nav>
  );
}