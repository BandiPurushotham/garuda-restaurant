"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";

export default function ProfilePage() {

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {

    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) return;

    const { data } = await supabase
      .from("orders")
      .select(`
        *,
        order_items (
          product_name,
          quantity
        )
      `)
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    setOrders(data || []);
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-4xl mx-auto p-4">

        <h1 className="text-2xl font-bold text-black mb-6">
          Your Orders
        </h1>

        {orders.length === 0 && (
          <p className="text-gray-600">
            No orders yet.
          </p>
        )}

        {orders.map((order) => (

          <div key={order.id} className="bg-white p-4 rounded shadow mb-4">

            <p className="font-semibold text-black">
              Total: ₹{order.total}
            </p>

            <ul className="text-gray-700 mt-2">
              {order.order_items?.map((item: any, i: number) => (
                <li key={i}>
                  {item.product_name} x{item.quantity}
                </li>
              ))}
            </ul>

            <p className="text-sm text-gray-500 mt-2">
              {new Date(order.created_at).toLocaleString()}
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}