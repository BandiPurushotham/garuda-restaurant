"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function AdminPage() {
    const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const router = useRouter();
  const [totalSales, setTotalSales] = useState(0);

  useEffect(() => {
  const a = new Audio("/notification.mp3");
  a.preload = "auto";
  setAudio(a);
}, []);

  

  useEffect(() => {

  fetchOrders();

  const channel = supabase
    .channel("orders-channel")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "orders",
      },
      (payload) => {
        console.log("NEW ORDER:", payload);

        fetchOrders();

        if (soundEnabled) {
          playSound();
        }
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };

}, [soundEnabled]);

  // 🔐 Check admin access
  async function checkAdmin() {
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    router.push("/login");
    return;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .single();

  if (profile?.role !== "admin") {
    alert("Unauthorized access");
    router.push("/");
  }
}

  // 🔊 Notification sound
  function playSound() {
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
}

  // 📦 Fetch orders with items
  async function fetchOrders() {

  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        product_name,
        quantity
      )
    `)
    .order("created_at", { ascending: true });

  if (error) {
    console.log("FETCH ERROR:", error);
    return;
  }

  setOrders(data || []);

  // 🔥 DAILY SALES CALCULATION
  const today = new Date().toDateString();

  const total = (data || []).reduce((sum, order) => {

    const orderDate = new Date(order.created_at).toDateString();

    if (orderDate === today) {
      return sum + Number(order.total || 0);
    }

    return sum;

  }, 0);

  console.log("TODAY SALES:", total);

  setTotalSales(total);
}

  // ⚡ useEffect (admin + realtime)
  useEffect(() => {
    checkAdmin();
    fetchOrders();

    const channel = supabase
      .channel("orders-channel")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "orders",
        },
        () => {
          fetchOrders();
          if (soundEnabled) {
    playSound();
  }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-4xl mx-auto p-4">

        <div className="flex justify-between items-center mb-6">

  <h1 className="text-2xl font-bold text-black">
    Admin Orders
  </h1>
  <button
  onClick={() => {
    if (audio) {
      audio.play();
      setSoundEnabled(true);
    }
  }}
  className="mb-4 bg-black text-white px-3 py-1 rounded"
>
  Enable Sound
</button>

  <div className="bg-black text-white px-4 py-2 rounded">
    Today Sales: ₹{totalSales}
  </div>
  

</div>

        <div className="space-y-4">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-white p-4 rounded-lg shadow"
            >

              <p className="font-semibold text-black">
                Customer: {order.name}
              </p>

              <p className="text-gray-600">
                Phone: {order.phone}
              </p>

              <p className="text-gray-600">
                Address: {order.address}
              </p>

              {/* 🧾 ITEMS */}
              <div className="mt-2">
                <p className="font-semibold text-black">Items:</p>

                <ul className="text-black">
                  {order.order_items?.map((item: any, index: number) => (
                    <li key={index}>
                      {item.product_name} x{item.quantity}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="font-semibold mt-2 text-black">
                Total: ₹{order.total}
              </p>
              

              <p className="text-sm text-gray-500">
                {new Date(order.created_at).toLocaleString()}
              </p>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}