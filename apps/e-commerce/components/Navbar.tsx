import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home } from "lucide-react";
import ShopingCartIcon from "./ShopingCartIcon";

function Navbar() {
  return (
    <nav
      className="w-full py-3 px-4 mb-3 flex items-center justify-between 
      bg-white/70 backdrop-blur-md shadow-sm border-b border-gray-200"
    >
      {/* LEFT */}
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/fd064553-fa71-4fc9-9bbd-c02b46c874d3-removebg-preview.png"
          alt="E-commerce"
          width={40}
          height={40}
          className="w-7 h-7 md:w-10 md:h-10"
        />
        <p className="hidden md:block text-lg font-semibold tracking-wide text-gray-700">
          E-Commerce
        </p>
      </Link>

      {/* RIGHT */}
      <div className="flex items-center gap-5">
        <SearchBar />

        <Link href="/" className="hover:bg-gray-100 p-2 rounded-xl transition">
          <Home className="w-5 h-5 text-gray-600" />
        </Link>

        <button className="hover:bg-gray-100 p-2 rounded-xl transition">
          <Bell className="w-5 h-5 text-gray-600" />
        </button>

        <ShopingCartIcon />

        <Link
          href="/login"
          className="px-4 py-2 rounded-xl text-sm font-medium bg-red-300 text-white 
          hover:bg-blue-700 transition shadow-sm"
        >
          Sign in
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
