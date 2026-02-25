"use client";

import userCartStore from "@/store/cartStore";
import { ProductsType } from "@/Types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";

const ProductCard = ({ product }: { product: ProductsType }) => {
  const [productType, setProductType] = useState({
    size: product.sizes?.[0] || "",
    color: product.colors?.[0] || "",
  });

  const { addToCart } = userCartStore();

  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductType((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const imageSrc =
    product.images?.[productType.color] || "/images/default.png";

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: imageSrc,
      selectedSize: productType.size,   // ✅ fixed
      selectedColor: productType.color, // ✅ fixed
    });

    toast.success("Product added to cart");
  };

  return (
    <div className="shadow-lg rounded-lg overflow-hidden bg-white">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain hover:scale-105 transition-all duration-300"
          />
        </div>
      </Link>

      <div className="flex flex-col gap-4 p-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">
          {product.shortDescription}
        </p>

        {/* Size */}
        {product.sizes && (
          <div className="flex flex-col gap-1 text-xs">
            <span className="text-gray-500">Size</span>
            <select
              className="ring ring-gray-300 rounded-md px-2 py-1"
              value={productType.size}
              onChange={(e) =>
                handleProductType({
                  type: "size",
                  value: e.target.value,
                })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Color */}
        <div className="flex flex-col gap-1 text-xs">
          <span className="text-gray-500">Colors</span>
          <div className="flex items-center gap-2">
            {product.colors?.map((color) => (
              <div
                key={color}
                onClick={() =>
                  handleProductType({
                    type: "color",
                    value: color,
                  })
                }
                className={`w-4 h-4 rounded-full cursor-pointer border ${
                  productType.color === color
                    ? "border-gray-400"
                    : "border-gray-200"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="font-medium">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={handleAddToCart}
            className="ring ring-gray-200 flex gap-2 items-center shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer hover:text-white hover:bg-black transition-all duration-200"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;