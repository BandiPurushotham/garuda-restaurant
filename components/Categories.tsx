"use client";

interface Props {
  active: string;
  setActive: (value: string) => void;
}

export default function Categories({ active, setActive }: Props) {

  const categories = [
    "All",
    "Veg",
    "Non-Veg",
    "Starters",
    "Drinks"
  ];

  return (
    <div className="flex gap-3 overflow-x-auto py-4">

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActive(category)}
          className={`px-4 py-2 rounded-full whitespace-nowrap transition 
          
          ${
            active === category
              ? "bg-yellow-500 text-black"
              : "bg-white text-gray-700 border"
          }`}
        >
          {category}
        </button>
      ))}

    </div>
  );
}