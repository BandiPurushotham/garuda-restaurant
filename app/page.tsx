"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FoodCard from "@/components/FoodCard";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/hooks/useCart";

export default function Home() {

  const [category, setCategory] = useState("All");
  const [foods, setFoods] = useState<any[]>([]);
  const [banners, setBanners] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const items = useCart((state) => state.items);

  useEffect(() => {
  const inputs = document.querySelectorAll("input");

  if (inputs.length === 0) return;

  const searchInput = inputs[0]; // first input (your search bar)

  const handleInput = (e: any) => {
    setSearch(e.target.value);
  };

  searchInput.addEventListener("input", handleInput);

  return () => {
    searchInput.removeEventListener("input", handleInput);
  };
}, []);
 
  useEffect(() => {
  fetchBanners();
}, []);

async function fetchBanners() {
  const { data } = await supabase
    .from("banners")
    .select("*")
    .eq("active", true);

  setBanners(data || []);
}
{banners.length > 0 && (
  <div className="bg-yellow-400 text-black p-3 text-center font-semibold">
    {banners[0].text}
  </div>
)}

  useEffect(() => {
  fetchProducts();
}, []);

async function fetchProducts() {
  const { data } = await supabase.from("products").select("*");
  setFoods(data || []);
}

  

  const filteredFoods = foods.filter((food) => {

  const matchesCategory =
    category === "All" || food.category === category;

  const matchesSearch =
    food.name.toLowerCase().includes(search.toLowerCase());

  return matchesCategory && matchesSearch;
});

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />
      {banners.length > 0 && (
  <div className="bg-yellow-400 text-black p-3 text-center font-semibold">
    {banners[0].text}
  </div>
)}

      <Hero
/>
{search && (
  <div className="max-w-6xl mx-auto px-4">

    <div className="bg-white border rounded mt-2">

      {foods
        .filter((food) =>
          food.name.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 5)
        .map((food) => (
          <div
            key={food.id}
            onClick={() => setSearch(food.name)}
            className="p-2 hover:bg-gray-100 cursor-pointer text-black"
          >
            {food.name}
          </div>
        ))}

    </div>

  </div>
)}
      

      <div className="max-w-6xl mx-auto p-4 text-black">

        <Categories active={category} setActive={setCategory} />
        <div className="mb-4">

  <input
    type="text"
    placeholder="Search food..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full p-3 rounded border text-black"
  />
  {search && (
  <div className="bg-white border rounded mb-4 max-h-40 overflow-y-auto">

    {foods
      .filter((food) =>
        food.name.toLowerCase().includes(search.toLowerCase())
      )
      .slice(0, 5)
      .map((food) => (
        <div
          key={food.id}
          onClick={() => setSearch(food.name)}
          className="p-2 hover:bg-gray-100 cursor-pointer text-black"
        >
          {food.name}
        </div>
      ))}

  </div>
)}

</div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

          {filteredFoods.map((food, index) => (
            <FoodCard
              key={index}
              id={food.id} 
              name={food.name}
              price={food.price}
              image={food.image}
            />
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
  href="/cart"
  className="w-1/2 text-center py-3 bg-black text-white font-semibold"
>
  BUY {items.length > 0 ? `(${items.length})` : ""}
</a>

</div>

    </main>
  );
}
