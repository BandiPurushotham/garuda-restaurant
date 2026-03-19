"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";

interface Props {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function FoodCard({ id, name, price, image }: Props) {

  const addItem = useCart((state) => state.addItem);

  return (
    <div className="bg-white rounded-lg shadow p-2">

      {/* Clickable Image */}
      <Link href={`/product/${id}`}>
        <img
          src={image}
          className="w-full h-32 object-cover rounded cursor-pointer"
        />
      </Link>

      <h3 className="font-semibold mt-2 text-black text-lg">
        {name}
      </h3>

      <p className="text-gray-750 text-lg font-semibold">
        ₹{price}
      </p>

      {/* ✅ ADD TO CART BUTTON */}
      <button
        onClick={() => addItem({ name, price, image })}
        className="mt-2 w-full bg-black text-white py-1 rounded font-semibold"
      >
        Add to Cart
      </button>

    </div>
  );
}