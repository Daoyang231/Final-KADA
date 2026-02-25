/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <div className="mt-1 w-full bg-[#0f172a] flex flex-col items-center md:flex-row md:items-start p-5 rounded-lg text-white">
      <div>
        <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8 px-8 md:px-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <h2 className="text-white text-2xl font-bold mb-4">MyStore</h2>
              <p className="text-sm leading-6">
                We provide high quality smartphones and electronics with the
                best prices and fast delivery.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-white cursor-pointer">Home</li>
                <li className="hover:text-white cursor-pointer">Shop</li>
                <li className="hover:text-white cursor-pointer">About Us</li>
                <li className="hover:text-white cursor-pointer">Contact</li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-4">
                Customer Service
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-white cursor-pointer">FAQ</li>
                <li className="hover:text-white cursor-pointer">Shipping</li>
                <li className="hover:text-white cursor-pointer">Returns</li>
                <li className="hover:text-white cursor-pointer">
                  Privacy Policy
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-4">
                Contact Us
              </h3>
              <p className="text-sm mb-2">📍 Vientiane, Laos</p>
              <p className="text-sm mb-2">📞 +856 20 1234 5678</p>
              <p className="text-sm mb-4">✉️ support@mystore.com</p>

              <div className="flex gap-4 text-xl">
                <span className="hover:text-white cursor-pointer">🌐</span>
                <span className="hover:text-white cursor-pointer">📘</span>
                <span className="hover:text-white cursor-pointer">📸</span>
                <span className="hover:text-white cursor-pointer">🐦</span>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-semibold text-lg">
                Subscribe to our Newsletter
              </h3>
              <p className="text-sm text-gray-400">
                Get updates about new products and special offers.
              </p>
            </div>

            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 w-full md:w-64 rounded-l-lg outline-none text-gray-200"
              />
              <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-r-lg text-white font-semibold transition">
                Subscribe
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} DAO. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Footer;
