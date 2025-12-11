"use client";

import useCartStore from "@/app/Store/cartStore";
import { ProductType } from "@/Types/Types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";

function ProductCard({ product }: { product: ProductType }) {
  const [productTypes, setProductTypes] = useState<{
    size: string;
    color: string;
  }>({
    size: product.sizes[0] as string,
    color: product.colors[0] as string,
  });
  const { addToCart } = useCartStore();
  const handleAddTocart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: productTypes.size,
      selectedColor: productTypes.color,
    });
    toast.success("Product Added To Cart Succesfully ");
  };
  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductTypes((prev) => ({ ...prev, [type]: value }));
  };
  console.log(productTypes);
  return (
    <div className="rounded-xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link href={`products/${product.id}`}>
        <div className="relative aspect-2/3 rounded-xl overflow-hidden">
          <Image
            src={product.images[productTypes.color] || ""}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-all duration-300"
          />
        </div>
      </Link>

      <div className="flex flex-col gap-4 p-4 bg-red-300">
        <h1 className="font-semibold text-gray-800">{product.name}</h1>

        <p className="text-sm text-gray-500">{product.shortDescription}</p>

        {/* SIZE & COLOR */}
        <div className="flex items-center gap-6 text-xs">
          {/* SIZE */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-600">Size</span>
            <select
              onChange={(e) =>
                handleProductType({ type: "size", value: e.target.value })
              }
              className="bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-sm shadow-sm
            hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* COLOR */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-600">Color</span>

            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <div
                  key={color}
                  onClick={() =>
                    handleProductType({ type: "color", value: color })
                  }
                  className={`cursor-pointer border rounded-full p-1 transition-all
                ${
                  productTypes.color === color
                    ? "border-gray-500 shadow-sm scale-110"
                    : "border-gray-300 hover:border-gray-400"
                }`}
                >
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: color }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-gray-900">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={handleAddTocart}
            className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm shadow-md
          hover:bg-black transition-all"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
