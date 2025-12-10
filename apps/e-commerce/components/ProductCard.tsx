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
    <div className="shadow-lg rounded-lg overflow-hidden">
      <Link href={`products/${product.id}`}>
        <div className="relative aspect-2/3">
          <Image
            src={product.images[productTypes.color] || ""}
            alt={product.name}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            fill
            className="object-cover hover:scale-105 transition-all duration-300"
          />
        </div>
      </Link>
      <div className="flex flex-col gap-4 p-4 ">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.shortDescription}</p>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Size</span>
            <select
              onChange={(e) =>
                handleProductType({ type: "size", value: e.target.value })
              }
              name="size"
              id="size"
              className="ring ring-gray-300 rounded-md px-2 py-1 "
            >
              {product.sizes.map((size) => {
                return (
                  <option key={size} value={size}>
                    {size.toUpperCase()}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-grray-500">Color</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => {
                return (
                  <div
                    className={`cursor-pointer border ${productTypes.color === color ? "border-gray-400" : "border-gray-200"} rounded-full p-[1.2px]`}
                    key={color}
                    onClick={(e) =>
                      handleProductType({ type: "color", value: color })
                    }
                  >
                    <div
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ background: color }}
                    ></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-medium ">${product.price.toFixed(2)}</p>
          <button
            onClick={handleAddTocart}
            className="flex items-center gap-2 ring-1 ring-gray-200 shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer hover:text-white hover:bg-black transition-all duration-300"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
