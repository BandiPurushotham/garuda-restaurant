"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {

  const items = useCart((state) => state.items);

  return (
    <nav className="w-full bg-black text-white px-4 py-3 flex items-center justify-between">

      <Link href="/">
        <h1 className="text-xl font-bold tracking-wide">
          🦅 Garuda Restaurant
        </h1>
      </Link>

      <Link
        href="/cart"
        className="flex items-center gap-2 bg-yellow-500 text-black px-3 py-1 rounded-lg hover:bg-yellow-400 transition"
      >
        <ShoppingCart size={18} />
        Cart ({items.length})
      </Link>

    </nav>
  );
}