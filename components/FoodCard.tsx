"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface Props {
  name: string;
  price: number;
  image: string;
}

export default function FoodCard({ name, price, image }: Props) {

  const addItem = useCart((state) => state.addItem);

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover"
        loading="lazy"
      />

      <div className="p-3">

        <h3 className="font-semibold text-lg">
          {name}
        </h3>

        <p className="text-gray-500 text-sm">
          ₹{price}
        </p>

        <button
          onClick={() =>
            addItem({
              name,
              price,
              image,
            })
          }
          className="mt-3 flex items-center gap-2 bg-yellow-500 text-black px-3 py-2 rounded-lg hover:bg-yellow-400 transition"
        >
          <ShoppingCart size={16} />
          Add
        </button>

      </div>

    </div>
  );
}