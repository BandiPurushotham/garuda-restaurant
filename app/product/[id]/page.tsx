"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/hooks/useCart";

export default function ProductPage() {

  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const addItem = useCart((state) => state.addItem);

  useEffect(() => {
    fetchProduct();
  }, []);

  async function fetchProduct() {

    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    setProduct(data);

    if (data) {
      const { data: relatedData } = await supabase
        .from("products")
        .select("*")
        .eq("category", data.category);

      setRelated(relatedData || []);
    }
  }

  if (!product) return <p className="p-4">Loading...</p>;

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-4xl mx-auto p-4">

        <img
          src={product.image}
          className="w-full h-64 object-cover rounded"
        />

        <h1 className="text-2xl font-bold mt-4 text-black">
          {product.name}
        </h1>

        <p className="text-gray-600 mt-2">
          ₹{product.price}
        </p>

        <button
          onClick={() =>
            addItem({
              name: product.name,
              price: product.price,
              image: product.image,
            })
          }
          className="mt-4 bg-black text-white px-4 py-2 rounded"
        >
          Add to Cart
        </button>

        {/* Related */}
        <h2 className="text-xl font-bold mt-8 text-black">
          Related Items
        </h2>

        <div className="grid grid-cols-2 gap-4 mt-4">

          {related.map((item) => (
            <div key={item.id} className="bg-white p-2 rounded shadow">

              <img
                src={item.image}
                className="h-32 w-full object-cover rounded"
              />

              <p className="font-semibold text-black">
                {item.name}
              </p>

            </div>
          ))}

        </div>

      </div>
      <div className="fixed bottom-0 left-0 w-full bg-white shadow flex z-50">

  <a
    href="/"
    className="w-1/2 text-center py-3 bg-gray-200 text-black font-semibold"
  >
    Home
  </a>

  <a
    href="/checkout"
    className="w-1/2 text-center py-3 bg-black text-white font-semibold"
  >
    Checkout
  </a>

</div>

    </main>
  );
}