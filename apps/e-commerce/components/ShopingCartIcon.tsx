"use client";

import useCartStore from "@/app/Store/cartStore";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function ShopingCartIcon() {
  const { cart, hasHydrated } = useCartStore();
  if (!hasHydrated) return <></>;
  return (
    <Link href={"/cart"} className="relative">
      <ShoppingBag className="w-4 h-4 text-gray-600" />
      <span className="absolute -top-3 -right-3 bg-amber-400 text-grray-600 rounded-full w-4 h-4 flex items-center justify-center text-xs font-medium">
        {cart.reduce((acc, items) => acc + items.quantity, 0)}
      </span>
    </Link>
  );
}
