"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function HeroSlider() {
  const slides = [
    {
      id: 1,
      title: "Discover Your Style",
      desc: "Explore our latest collection of trendy outfits for every season.",
      img: "/alejo-reinoso--IlmDnJg5cg-unsplash.jpg",
    },
    {
      id: 2,
      title: "Fashion Deals 2025",
      desc: "Save big with exclusive discounts on top fashion brands!",
      img: "/alyssa-strohmann-TS--uNw-JqE-unsplash.jpg",
    },
    {
      id: 3,
      title: "Dress With Confidence",
      desc: "Find high-quality clothes that match your personality and lifestyle.",
      img: "/mediamodifier-7cERndkOyDw-unsplash.jpg",
    },
  ];

  return (
    <div className="w-full py-2 h-[80vh] md:h-[90vh] relative rounded-2xl overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 4000 }}
        effect="fade"
        loop
        pagination={{ clickable: true }}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="absolute inset-0 bg-black/40"></div>

              <div className="absolute inset-0 flex flex-col justify-center items-start p-8 md:p-16 text-white">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-md md:text-xl max-w-lg drop-shadow-md">
                  {slide.desc}
                </p>
                <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-medium transition">
                  Shop Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
