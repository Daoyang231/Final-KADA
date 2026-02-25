'use client';

import React from 'react';
import { Shirt, ShoppingBasket } from 'lucide-react';
import { IoPhonePortraitOutline } from 'react-icons/io5';
import { CgAppleWatch } from 'react-icons/cg';
import { FaHeadphones } from 'react-icons/fa';
import { SlScreenSmartphone } from 'react-icons/sl';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

const categories = [
  {
    name: "All",
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: "all",
  },
  {
    name: "Smartphone",
    icon: <SlScreenSmartphone className="w-4 h-4" />,
    slug: "smartphone",
  },
  {
    name: "Samsung",
    icon: <IoPhonePortraitOutline className="w-4 h-4" />,
    slug: "samsung",
  },
  {
    name: "Apple Watch",
    icon: <CgAppleWatch className="w-4 h-4" />,
    slug: "apple-watch",
  },
  {
    name: "Sony WH",
    icon: <FaHeadphones className="w-4 h-4" />,
    slug: "sony-wh",
  },
  {
    name: "T-Shirts",
    icon: <Shirt className="w-4 h-4" />,
    slug: "t-shirts",
  },
];

const Categories = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const selectedCategory = searchParams.get("category");

  const handleClick = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", value || "all");
    router.push(`${pathname}?${params.toString()}`, {scroll: false});
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 bg-gray-100 rounded-lg mb-4 p-2 text-sm">
      {categories.map((category) => (
        <div
          key={category.slug}
          onClick={() => handleClick(category.slug)}
          className={`flex items-center gap-2 px-4 py-2 cursor-pointer border rounded-lg transition
            ${
              category.slug === selectedCategory
                ? "bg-white border-blue-500 text-black"
                : "text-gray-500 hover:border-blue-400"
            }`}
        >
          {category.icon}
          <span>{category.name}</span>
        </div>
      ))}
    </div>
  );
};

export default Categories;