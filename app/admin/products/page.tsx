"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function AdminProducts() {

  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Veg");
   const [image, setImage] = useState<File | null>(null);
  const [bannerText, setBannerText] = useState("");
  const router = useRouter();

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
    router.push("/");
  }
}



async function addBanner() {
  await supabase.from("banners").insert([
    { text: bannerText }
  ]);
}


  useEffect(() => {
    checkAdmin();
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data } = await supabase.from("products").select("*");
    setProducts(data || []);
  }

  async function addProduct() {

  if (!name || !price || !image) {
    alert("Fill all fields");
    return;
  }

  // Upload image to Supabase storage
  const fileName = `${Date.now()}-${image.name}`;

  const { data, error } = await supabase.storage
    .from("products")
    .upload(fileName, image);

  if (error) {
    alert("Image upload failed");
    return;
  }

  // Get public URL
  const { data: urlData } = supabase.storage
    .from("products")
    .getPublicUrl(fileName);

  const imageUrl = urlData.publicUrl;

  // Insert product
  await supabase.from("products").insert([
  {
    name,
    price: Number(price),
    image: imageUrl,
    category,
  },
]);

  setName("");
  setPrice("");
  setImage(null);

  fetchProducts();
}

  async function deleteProduct(id: string) {
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  }

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-4xl mx-auto p-4">

        <h1 className="text-2xl font-bold text-black mb-6">
          Admin Products
        </h1>

        {/* Add Product */}
        <div className="bg-white p-4 rounded-lg shadow mb-6 space-y-3">

          <input
            type="text"
            placeholder="Product Name"
            className="w-full border p-3 rounded text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            className="w-full border p-3 rounded text-black"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          {/* Category */}
<select
  className="w-full border p-3 rounded text-black"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option>Veg</option>
  <option>Non-Veg</option>
  <option>Starters</option>
  <option>Drinks</option>
</select>

          <input
            type="file"
            className="w-full border p-2 rounded text-black"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            />

          <button
            onClick={addProduct}
            className="w-full bg-black text-white py-2 rounded"
          >
            Add Product
          </button>

        </div>

        {/* Product List */}
        <div className="space-y-3">

          {products.map((product) => (

            <div
  key={product.id}
  className="bg-white p-3 rounded-lg shadow flex justify-between items-center"
>

  <div className="flex items-center gap-4">

    <img
      src={product.image}
      alt={product.name}
      className="w-16 h-16 object-cover rounded"
    />

    <div>
      <p className="font-semibold text-black">
        {product.name}
      </p>
      <p className="text-gray-600">
        ₹{product.price}
      </p>
    </div>

  </div>

  <button
    onClick={() => deleteProduct(product.id)}
    className="text-red-500"
  >
    Delete
  </button>

</div>

          ))}

        </div>

      </div>

    </main>
  );
}