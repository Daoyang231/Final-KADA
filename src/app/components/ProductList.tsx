/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import Categories from "./Categories";
import { ProductsType } from "@/Types";
import ProductCard from "./productCard";
import Link from "next/link";
import Filter from "./Filter";

const products: ProductsType[] = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    shortDescription:
      "6.7-inch Super Retina XDR display, A15 Bionic chip, triple-camera system.",
    description:
      "The iPhone 17 Pro Max features a stunning 6.7-inch Super Retina XDR display, A15 Bionic chip, and an advanced triple-camera system.",
    price: 1099,
    sizes: ["S", "M", "L", "XL"],
    colors: ["red", "black", "blue"],
    images: {
      red: "/images/iph.avif",
      black: "/images/17.avif",
      blue: "/images/16.webp",
    },
  },
  {
    id: 2,
    name: "Samsung Galaxy S21 Ultra",
    shortDescription:
      "6.8-inch Dynamic AMOLED, Exynos 2100, quad-camera system.",
    description:
      "The Samsung Galaxy S21 Ultra boasts a stunning 6.8-inch display and powerful processor.",
    price: 1199,
    sizes: ["S", "M", "L", "XL"],
    colors: ["black", "purple", "blue"],
    images: {
      black: "/images/samsung.webp",
      purple: "/images/2.webp",
      blue: "/images/3.png",
    },
  },
  {
    id: 3,
    name: "Apple Watch Series 7",
    shortDescription:
      "Always-on Retina display, faster charging, enhanced durability.",
    description:
      "The Apple Watch Series 7 is the ultimate smartwatch for health and connectivity.",
    price: 399,
    sizes: ["S", "M", "L", "XL"],
    colors: ["white", "black", "blue"],
    images: {
      white: "/images/apple.webp",
      black: "/images/7.webp",
      blue: "/images/apple.webp",
    },
  },
  {
    id: 4,
    name: "Sony WH-1000XM4",
    shortDescription:
      "Industry-leading noise cancellation and premium sound quality.",
    description:
      "Sony WH-1000XM4 offers exceptional sound and long battery life.",
    price: 349,
    sizes: ["S", "M", "L", "XL"],
    colors: ["black", "silver", "blue"],
    images: {
      black: "/images/sony-wh.webp",
      silver: "/images/sony-wh.webp",
      blue: "/images/sony-wh.webp",
    },
  },
  {
    id: 5,
    name: "iPad Pro 12.9",
    shortDescription:
      "12.9-inch Liquid Retina XDR display, M1 chip, Pro camera system.",
    description:
      "The iPad Pro 12.9 is a powerful tablet with a stunning display and advanced features.",
    price: 1099,
    sizes: ["S", "M", "L", "XL"],
    colors: ["silver", "gray", "brown"],
    images: {
      silver: "/images/ipad1.avif",
      gray: "/images/ipad1.avif",
      brown: "/images/ipad1.avif",
    },
  },
  {
    id: 6,
    name: "T-Shirts",
    shortDescription:
      "Comfortable and stylish T-shirts in various colors and sizes.",
    description:
      "Our T-shirts are made from high-quality materials, offering comfort and style for everyday wear.",
    price: 29,
    sizes: ["S", "M", "L", "XL"],
    colors: ["white", "black", "blue"],
    images: {
      white: "/images/t-shirt.webp",
      black: "/images/t-shirt.webp",
      blue: "/images/t-shirt.webp",
    },
  },
];

const ProductList = ({
  category,
  params,
}: {
  category: string;
  params: "homepage" | "products";
}) => {
  return (
    <div className="w-full">
      <Categories />
      {params === "homepage" && <Filter/>}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Link
        href={category ? `/product/?category = ${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        View all products
      </Link>
    </div>
  );
};

export default ProductList;
