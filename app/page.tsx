"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FoodCard from "@/components/FoodCard";

export default function Home() {

  const [category, setCategory] = useState("All");

  const foods = [
    {
      name: "Veg Burger",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349",
      category: "Veg",
    },
    {
      name: "Chicken Biryani",
      price: 220,
      image:
        "https://images.unsplash.com/photo-1604908176997-431d01f2c0f1",
      category: "Non-Veg",
    },
    {
      name: "French Fries",
      price: 90,
      image:
        "https://images.unsplash.com/photo-1576107232684-1279f390859f",
      category: "Starters",
    },
    {
      name: "Cold Coffee",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      category: "Drinks",
    },
  ];

  const filteredFoods =
    category === "All"
      ? foods
      : foods.filter((food) => food.category === category);

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <Hero />

      <div className="max-w-6xl mx-auto p-4">

        <Categories active={category} setActive={setCategory} />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

          {filteredFoods.map((food, index) => (
            <FoodCard
              key={index}
              name={food.name}
              price={food.price}
              image={food.image}
            />
          ))}

        </div>

      </div>

    </main>
  );
}
