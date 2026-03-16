"use client";

import Navbar from "@/components/Navbar";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {

  const items = useCart((state) => state.items);
  const removeItem = useCart((state) => state.removeItem);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-3xl mx-auto p-4">

        <h1 className="text-2xl font-bold mb-6">
          Your Cart
        </h1>

        {items.length === 0 && (
          <p className="text-gray-500">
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
                <h3 className="font-semibold">
                  {item.name}
                </h3>
                <p className="text-gray-500">
                  ₹{item.price}
                </p>
              </div>

              <button
                onClick={() => removeItem(index)}
                className="text-red-500 font-semibold"
              >
                Remove
              </button>

            </div>
          ))}

        </div>

        {items.length > 0 && (
          <div className="mt-6 bg-white p-4 rounded-lg shadow">

            <div className="flex justify-between text-lg font-semibold">

              <span>Total</span>
              <span>₹{total}</span>

            </div>

            <button
              className="w-full mt-4 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>

          </div>
        )}

      </div>

    </main>
  );
}