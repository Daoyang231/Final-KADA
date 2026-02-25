"use client";

import { CartItemsType } from "@/Types";
import { ArrowRight, Trash2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import ShoppingForm from "../components/ShoppingForm";
import PaymentForm from "../components/Paymentform";
import Image from "next/image";

const steps = [
  { id: 1, title: "Shopping Cart" },
  { id: 2, title: "Shopping Address" },
  { id: 3, title: "Shopping Method" },
];

// Main exported component with Suspense
export default function CartPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading cart...</div>}>
      <CartContent />
    </Suspense>
  );
}

// Inner component that uses useSearchParams
const CartContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // CART ITEMS (dynamic state)
  const [cartItems, setCartItems] = useState<CartItemsType[]>([
    {
      id: 1,
      name: "iPhone 17 Pro Max",
      shortDescription:
        "6.7-inch Super Retina XDR display, A15 Bionic chip, triple-camera system.",
      description:
        "The iPhone 17 Pro Max features a stunning display and powerful chip.",
      price: 1099,
      sizes: ["S", "M", "L", "XL"],
      colors: ["amber", "black", "blue"],
      images: {
        amber: "/images/iph.avif",
        black: "/images/iph.avif",
        blue: "/images/iph.avif",
      },
      quantity: 1,
      selectedSize: "L",
      selectedColor: "amber",
    },
    {
      id: 2,
      name: "iPhone 17 Pro Black",
      shortDescription: "Another model with great features.",
      description: "Full description here.",
      price: 999,
      sizes: ["S", "M", "L"],
      colors: ["black"],
      images: {
        black: "/images/iph.avif",
      },
      quantity: 2,
      selectedSize: "M",
      selectedColor: "black",
    },
  ]);

  const [shoppingForm, setShoppingForm] = useState<any>(null);

  // Safe step parsing with default
  const stepParam = searchParams.get("step");
  const activeStep = stepParam ? parseInt(stepParam) : 1;

  // SUBTOTAL
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const discount = 10;
  const shippingFee = 10;
  const total = subtotal - discount + shippingFee;

  const handleContinue = () => {
    if (activeStep === 1) {
      router.push("/cart?step=2", { scroll: false });
    } else if (activeStep === 2) {
      router.push("/cart?step=3", { scroll: false });
    }
  };

  // REMOVE ITEM
  const handleRemove = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col gap-8 items-center justify-center mt-12">
      <h1 className="text-2xl font-medium">Your Shopping Cart</h1>

      {/* STEPS */}
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex items-center gap-2 border-b-2 pb-4 ${
              step.id === activeStep
                ? "border-gray-800 font-semibold"
                : "border-gray-200"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full text-white flex items-center justify-center ${
                step.id === activeStep ? "bg-gray-800" : "bg-gray-400"
              }`}
            >
              {step.id}
            </div>
            <p
              className={`text-sm font-medium ${
                step.id === activeStep ? "text-gray-800" : "text-gray-400"
              }`}
            >
              {step.title}
            </p>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="w-full flex flex-col lg:flex-row gap-16">
        {/* LEFT SIDE */}
        <div className="w-full lg:w-7/12 shadow-lg border-gray-100 p-8 rounded-lg flex flex-col gap-8">
          {activeStep === 1 && (
            <div>
              <h2 className="font-semibold mb-4">Products</h2>

              {cartItems.length === 0 && (
                <p className="text-gray-500">Your cart is empty.</p>
              )}

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b pb-6"
                >
                  {/* LEFT: IMAGE + DETAILS */}
                  <div className="flex items-center gap-6">
                    {/* IMAGE */}
                    <div className="relative w-24 h-24 bg-gray-50 rounded-lg overflow-hidden">
                      <Image
                        src={
                          item.images[
                            item.selectedColor as keyof typeof item.images
                          ]
                        }
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="flex flex-col gap-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                      <p className="text-sm text-gray-500">
                        Size: {item.selectedSize}
                      </p>
                      <p className="text-sm text-gray-500">
                        Color: {item.selectedColor}
                      </p>
                      <p className="font-medium">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* DELETE BUTTON */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="w-8 h-8 rounded-full hover:bg-red-200 transition duration-300 bg-red-100 text-red-500 flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeStep === 2 && (
            <ShoppingForm setShoppingForm={setShoppingForm} />
          )}

          {activeStep === 3 && shoppingForm && <PaymentForm />}

          {activeStep === 3 && !shoppingForm && (
            <p className="text-red-500">
              Please fill in the shipping form first.
            </p>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-5/12 shadow-lg border-gray-100 p-8 rounded-lg flex flex-col gap-6">
          <h2 className="font-semibold">Cart Detail</h2>

          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Subtotal</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>

          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Discount</p>
            <p>${discount}</p>
          </div>

          <div className="flex justify-between">
            <p className="text-sm text-gray-500">Shipping Fee</p>
            <p>${shippingFee}</p>
          </div>

          <hr />

          <div className="flex justify-between font-semibold">
            <p>Total</p>
            <p>${total.toFixed(2)}</p>
          </div>

          {activeStep < 3 && (
            <button
              onClick={handleContinue}
              className="w-full mt-4 bg-gray-800 hover:bg-gray-900 text-white transition-all duration-300 p-3 rounded-lg flex items-center justify-center gap-2"
            >
              {activeStep === 2 ? "Proceed to Payment" : "Continue"}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};