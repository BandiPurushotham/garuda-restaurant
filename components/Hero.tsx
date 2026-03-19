"use client";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

import { Search } from "lucide-react";
import { useState } from "react";

export default function Hero() {
    
  const [search, setSearch] = useState("");

  return (
    <section className="relative w-full h-[350px] flex items-center justify-center text-center">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-white px-4">

        <h1 className="text-4xl md:text-5xl font-bold">
          🦅 Garuda Restaurant
        </h1>

        <p className="mt-2 text-gray-200">
          Fresh Food • Fast Delivery • Great Taste
        </p>

        {/* Search bar */}
        

      </div>
    </section>
  );
}