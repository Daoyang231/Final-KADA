/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation as SwiperNavigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Categories from "./components/Categories";
import ProductList from "./components/ProductList";
import Image from "next/image";
import { useSearchParams } from "next/navigation";

const HomePage = () => {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || undefined;

  const handleButtonClick = () => {
    alert("Welcome to MyStore");
  };

  return (
    <div className="w-full">
      {/* ================= HERO SLIDER ================= */}
      <div className="w-full h-[500px]">
        <Swiper
          modules={[SwiperNavigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          className="h-full"
        >
          {/* ===== Slide 1 ===== */}
          <SwiperSlide>
            <div className="relative h-full w-full bg-gradient-to-r from-[#cfd3ff] to-[#0f172a] flex items-center px-6 md:px-20 overflow-hidden">
              <div className="text-white max-w-xl space-y-6 z-10">
                <p className="text-sm font-semibold tracking-widest">
                  LazMall SUPER NEW ARRIVAL
                </p>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  REGISTER <br />
                  TO RECEIVE <br />
                  <span className="text-2xl md:text-4xl">
                    THE NEW GALAXY EARLY
                  </span>
                </h1>

                <button className="bg-black text-white px-8 py-4 text-lg font-semibold hover:bg-gray-800 transition rounded-lg">
                  REGISTER NOW →
                </button>
              </div>

              <div className="absolute right-6 bottom-6 flex gap-6">
                <Image
                  src={"/images/samsung.webp"}
                  width={300}
                  height={200}
                  alt="Galaxy"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* ===== Slide 2 ===== */}
          <SwiperSlide>
            <div className="relative h-full w-full bg-[#f7b2b2] flex items-center px-6 md:px-20">
              <div className="text-white max-w-2xl space-y-6">
                <p className="text-sm font-semibold tracking-widest">
                  LazMall BRAND DAY
                </p>

                <h1 className="text-4xl md:text-6xl font-extrabold">
                  BEST DEAL <br /> UP TO 50% OFF
                </h1>

                <button className="bg-black hover:bg-gray-900 transition px-10 py-4 text-xl font-semibold rounded-lg">
                  SHOP NOW →
                </button>
              </div>

              <div className="flex gap-6 mt-8 md:mt-0">
                <Image
                  src={"/images/iph.avif"}
                  width={250}
                  height={200}
                  alt="Phone"
                  className="rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* ===== Slide 3 ===== */}
          <SwiperSlide>
            <div className="relative h-full w-full bg-gradient-to-r from-[#1e3a8a] to-[#0f172a] flex flex-col md:flex-row items-center justify-between px-6 md:px-16">
              <div className="text-white space-y-6 max-w-lg">
                <h1 className="text-3xl md:text-4xl font-bold">
                  What Are You Looking For?
                </h1>
                <p className="text-gray-200">
                  Today We Have New Products For You
                </p>
                <button
                  onClick={handleButtonClick}
                  className="bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-lg font-semibold"
                >
                  Click Now
                </button>
              </div>

              <div className="flex gap-6 mt-8 md:mt-0">
                <Image
                  src={"/images/ipad1.avif"}
                  width={250}
                  height={200}
                  alt="Tablet"
                  className="rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* ================= PRODUCT LIST ================= */}
      <div className="mt-6">
        <ProductList category="category" params="homepage" />
      </div>
    </div>
  );
};

export default HomePage;