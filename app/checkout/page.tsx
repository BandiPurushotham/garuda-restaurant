"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useCart } from "@/hooks/useCart";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {

  const items = useCart((state) => state.items);
  const clearCart = useCart((state) => state.clearCart);
  const router = useRouter();

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.push("/login");
    }
  }

  async function placeOrder() {

    if (!name || !phone || !address) {
      setMessage("Please fill all fields");
      return;
    }

    const { data: userData } = await supabase.auth.getUser();

    const { data: orderData, error } = await supabase
      .from("orders")
      .insert([
        {
          name,
          phone,
          address,
          total,
          user_id: userData.user?.id,
        },
      ])
      .select()
      .single();

    if (error) {
      setMessage("Order failed");
      return;
    }

    const orderItems = items.map((item) => ({
      order_id: orderData.id,
      product_name: item.name,
      price: item.price,
      quantity: 1,
    }));

    await supabase.from("order_items").insert(orderItems);

setMessage("Order placed successfully!");
clearCart();   // ✅ CLEAR CART
    setTimeout(() => {
      setMessage("");
      router.push("/");
    }, 2000);
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      {/* Toast */}
      {message && (
        <div className="fixed top-4 right-4 bg-black text-white px-4 py-2 rounded">
          {message}
        </div>
      )}

      <div className="max-w-xl mx-auto p-4">

        <h1 className="text-2xl font-bold text-black mb-6">
          Checkout
        </h1>

        <div className="bg-white p-4 rounded shadow space-y-4">

          <input
            type="text"
            placeholder="Name"
            className="w-full border p-3 rounded text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            className="w-full border p-3 rounded text-black"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <textarea
            placeholder="Address"
            className="w-full border p-3 rounded text-black"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div className="flex justify-between text-black text-xl font-bold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            onClick={placeOrder}
            className="w-full bg-black text-white py-3 rounded"
          >
            Place Order
          </button>

        </div>

      </div>

    </main>
  );
}