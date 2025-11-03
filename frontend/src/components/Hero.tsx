"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Button } from "./ui/button";

export const Hero: React.FC = () => {
  const slides = [
    {
      id: 1,
      title: "New Winter Collection",
      subtitle: "Cozy Styles for Cold Days",
      img: "/assets/hero1.jpg",
      cta: "Shop Now",
    },
    {
      id: 2,
      title: "Exclusive Accessories",
      subtitle: "Add a Touch of Class",
      img: "/assets/hero2.jpg",
      cta: "Explore",
    },
    {
      id: 3,
      title: "Sustainable Fashion",
      subtitle: "Eco-Friendly. Premium Quality.",
      img: "/assets/hero3.jpg",
      cta: "Discover More",
    },
  ];

  return (
    <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-full bg-center bg-cover flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Content */}
              <div className="relative z-10 text-center text-white px-6 md:px-12">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl mb-6 opacity-90">
                  {slide.subtitle}
                </p>
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-gray-200 font-semibold"
                >
                  {slide.cta}
                </Button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};
