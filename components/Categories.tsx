"use client";

interface Props {
  active: string;
  setActive: (category: string) => void;
}

export default function Categories({ active, setActive }: Props) {

  const categories = ["All", "Veg", "Non-Veg", "Starters", "Drinks"];

  return (
    <div className="flex gap-2 overflow-x-auto p-3">

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`px-4 py-1 rounded shadow whitespace-nowrap ${
            active === cat
              ? "bg-black text-white"
              : "bg-white text-black"
          }`}
        >
          {cat}
        </button>
      ))}

    </div>
  );
}