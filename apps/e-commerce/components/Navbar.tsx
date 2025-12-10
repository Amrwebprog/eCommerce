import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingBag } from "lucide-react";
import ShopingCartIcon from "./ShopingCartIcon";

function Navbar() {
  return (
    <nav className="w-full py-3 mb-2 flex items-center border-b border-gray-200 justify-between">
      {/* LEFT */}
      <Link href={"/"} className="flex items-center">
        <Image
          src="/—Pngtree—ecommerce logo_6709791.png"
          alt="E-commerce"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block text-md font-medium tracking-wider">
          E-Commerce
        </p>
      </Link>
      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShopingCartIcon />
        <Link href="/login">Sign in</Link>
      </div>
    </nav>
  );
}

export default Navbar;
