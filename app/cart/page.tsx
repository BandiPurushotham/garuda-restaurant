"use client";

import Navbar from "@/components/Navbar";
import { useCart } from "@/hooks/useCart";
import Link from "next/link";

export default function CartPage() {

  // ✅ Zustand hooks (CORRECT)
  const items = useCart((state) => state.items);
  const removeItem = useCart((state) => state.removeItem);

  // ✅ Safe total calculation
  const total = items.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-3xl mx-auto p-4">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Your Cart
        </h1>

        {items.length === 0 && (
          <p className="text-gray-500 text-black">
            Your cart is empty.
          </p>
        )}

        <div className="space-y-4">

          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white p-3 rounded-lg shadow"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />

              <div className="flex-1">
                <h3 className="font-bold text-black text-xl">
                  {item.name}
                </h3>
                <p className="text-gray-1000 text-black text-lg font-semibold">
                  ₹{item.price}
                </p>
              </div>

              <button
                onClick={() => removeItem(item.name)}
                className="text-red-500 font-semibold text-lg"
              >
                Remove
              </button>

            </div>
          ))}

        </div>

        {items.length > 0 && (
          <div className="mt-10 bg-white p-4 rounded-lg shadow">

            <div className="flex justify-between text-2xl font-semibold text-black">

              <span>Total</span>
              <span>₹{total}</span>

            </div>

            <Link
              href="/checkout"
              className="block w-full mt-4 bg-black text-white py-3 text-center rounded-lg hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </Link>

          </div>
        )}

      </div>

    </main>
  );
}