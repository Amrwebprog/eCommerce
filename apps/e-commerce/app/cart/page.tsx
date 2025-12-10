"use client";

import PaymentForm from "@/components/PaymentForm";
import ShippingForm from "@/components/ShippingForm";
import { cartitemsType, shippingFromInputs } from "@/Types/Types";
import { ArrowRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import useCartStore from "../Store/cartStore";

const steps = [
  {
    id: 1,
    title: "Shoping catt",
  },
  {
    id: 2,
    title: "Shipping Address",
  },
  {
    id: 3,
    title: "Payment Method",
  },
];

export default function page() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeStep = parseInt(searchParams.get("step") || "1");
  const [shippingForm, setShippingForm] = useState<shippingFromInputs>();
  console.log(activeStep);
  const { cart, removeFromCart } = useCartStore();
  return (
    <div className="flex  flex-col gap-8 items-center justify-center mt-12">
      <h1 className="text-2xl font-medium">Your Shopping Cart</h1>
      <div className=" flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => {
          return (
            <div
              className={`flex item-center gap-2 border-b-2 pb-4 ${step.id === activeStep ? "border-gray-800" : "border-gray-200"}`}
              key={step.id}
            >
              <div
                className={`w-6 h-6 rounded-full text-white p-4 flex items-center justify-center ${step.id === activeStep ? "bg-gray-800" : "bg-gray-200"}`}
              >
                {step.id}
              </div>
              <p
                className={`text-sm font-medium ${step.id === activeStep ? "text-gray-800" : "text-gray-400"}`}
              >
                {step.title}
              </p>
            </div>
          );
        })}
      </div>
      <div className="w-full flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-7/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8">
          {activeStep === 1 ? (
            <>
              {cart.map((item) => {
                return (
                  <div
                    className="flex items-center justify-between"
                    key={item.id + item.selectedSize + item.selectedColor}
                  >
                    <div className="flex gap-8">
                      <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                        <Image
                          src={item.images[item.selectedColor] as string}
                          alt={item.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex flex-col justify-between">
                        <div className="flex flex-col gap-1">
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-gray-5000">
                            Quantity : {item.quantity}
                          </p>
                          <p className="text-xs text-gray-5000">
                            size : {item.selectedColor}
                          </p>
                          <p className="text-xs text-gray-5000">
                            {" "}
                            colorr : {item.selectedColor}
                          </p>
                        </div>
                        <p className="font-medium">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="">
                      <button
                        onClick={() => removeFromCart(item)}
                        className="w-8 h-8 hover:bg-red-200 transition-all duration-200 rounded-full bg-red-100 text-red-400 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </>
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <PaymentForm />
          ) : (
            <p className="text-sm text-gray-500">
              Pleas Fill in the shipping form to continoue
            </p>
          )}
        </div>
        <div className="w-full lg:w-5/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8 h-max">
          <h2 className="font-semibold"> Cart Details</h2>
          <div className="flex flex-col gap-4  ">
            <div className="flex justify-between text-sm ">
              <p className=" text-gray-500">subtotal</p>
              <p className=" font-medium">
                $
                {cart
                  .reduce((acc, items) => acc + items.price * items.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between text-sm ">
              <p className=" text-gray-500">Discount(10%)</p>
              <p className=" font-medium">$10</p>
            </div>
            <div className="flex justify-between text-sm ">
              <p className=" text-gray-500">Shipping fee</p>
              <p className=" font-medium">$ 10</p>
            </div>
          </div>
          <hr className="border-gray-200" />
          <div className="flex justify-between  ">
            <p className=" text-gray-800 font-semibold">Total</p>
            <p className=" font-medium">
              ${" "}
              {cart
                .reduce((acc, items) => acc + items.price * items.quantity, 0)
                .toFixed(2)}{" "}
            </p>
          </div>
          {activeStep === 1 && (
            <button
              onClick={() => router.push("/cart?step=2", { scroll: false })}
              className="w-full hover:bg-gray-900 duration-300 transition-all flex items-center gap-2 justify-center bg-gray-800 text-white p-2 rounded-lg cursor-pointer"
            >
              Continue
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
