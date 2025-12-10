"use client";

import { ProductType } from "@/Types/Types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function ProductInteraction({
  product,
  selectedSize,
  selectedColor,
}: {
  selectedSize: string;
  selectedColor: string;
  product: ProductType;
}) {
  const router = useRouter();
  const pathName = usePathname();
  const SearchParams = useSearchParams();
  const handleTypeChange = (type: string, value: string) => {
    const params = new URLSearchParams(SearchParams.toString());
    params.set(type, value);
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="flex flex-col gap-4 mt-4">
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">size</span>
        <div className="flex items-center gap-2">
          {product.sizes.map((size) => {
            return (
              <div
                className={`cursor-pointer border ${selectedSize === size ? "border-gray-600" : "border-gray-300"}`}
                key={size}
                onClick={() => {
                  handleTypeChange("size", size);
                }}
              >
                <div
                  className={`w-6 h-6 text-center flex items-center justify-center ${selectedSize === size ? "bg-black text-white" : "bg-white text-black"}`}
                >
                  {size.toUpperCase()}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">color</span>
        <div className="flex items-center gap-2">
          {product.colors.map((color) => {
            return (
              <div
                className={`cursor-pointer border ${selectedColor === color ? "border-gray-600" : "border-white"}`}
                key={color}
                onClick={() => {
                  handleTypeChange("color", color);
                }}
              >
                <div
                  className={`w-6 h-6`}
                  style={{ backgroundColor: color }}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col gap-2 text-sm"></div>
    </div>
  );
}

export default ProductInteraction;
