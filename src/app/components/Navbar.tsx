/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import React from "react";
import SearchBav from "./SearchBav";
import { Bell, HomeIcon, ShoppingCart } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      {/* left */}
      <Link className="flex items-center rounded-s-md" href={"/"}>
        <Image
          src="/images/logo-new-white-2.png"
          alt="logo"
          width={200}
          height={100}
          className="w-50 h-12 bg-black p-2 rounded-full md:w-50 md:h-12"
        />
      </Link>
      {/* right */}
      <div className=" flex  items-center gap-6">
        <SearchBav/>

        <Link href={"/"}><HomeIcon className="w-4 h-4 text-gray-600"/></Link>
        <Bell className="w-4 h-4 text-gray-600"/>
        
        <ShoppingCartIcon />

        <Link href={"/login"}>Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
