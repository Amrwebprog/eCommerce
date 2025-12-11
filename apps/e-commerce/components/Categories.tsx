"use client";

import {
  Briefcase,
  Footprints,
  Glasses,
  Hand,
  Shirt,
  ShoppingBasket,
  Venus,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  {
    name: "All",
    icon: ShoppingBasket,
    slug: "all",
  },
  {
    name: "T-shirts",
    icon: Shirt,
    slug: "t-shirts",
  },
  {
    name: "Shoes",
    icon: Footprints,
    slug: "shoes",
  },
  {
    name: "Accessories",
    icon: Glasses,
    slug: "accessories",
  },
  {
    name: "Bags",
    icon: Briefcase,
    slug: "bags",
  },
  {
    name: "Dresses",
    icon: Venus,
    slug: "dresses",
  },
  {
    name: "Jackets",
    icon: Shirt,
    slug: "jackets",
  },
  {
    name: "Gloves",
    icon: Hand,
    slug: "gloves",
  },
];

function Categories() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const selectedCategory = searchParams.get("category");

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", value);
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };

  return (
    <div
      className="w-full py-4 px-3 bg-white shadow-sm rounded-xl grid 
    grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3"
    >
      {categories.map((category) => {
        const isActive =
          category.slug === selectedCategory ||
          (selectedCategory === null && category.slug === "all");
        const Icon = category.icon;

        return (
          <button
            key={category.slug}
            onClick={() => handleChange(category.slug)}
            className={`flex flex-col items-center justify-center gap-1 py-3 rounded-xl border transition-all
              ${
                isActive
                  ? "bg-red-300 text-white border-red-600 shadow-md"
                  : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
              }
            `}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default Categories;
