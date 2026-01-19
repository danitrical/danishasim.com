"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface CustomSliderProps {
  slides: React.ReactNode[];
  className?: string;
  autoScrollDelay?: number; // in ms
}

export default function CustomSlider({
  slides,
  className,
  autoScrollDelay = 3000, // default 3s
}: CustomSliderProps) {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: autoScrollDelay, disableOnInteraction: false }}
      loop={true}
      spaceBetween={24}
      slidesPerView={1}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 3 },
      }}
      className={className}
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>{slide}</SwiperSlide>
      ))}
    </Swiper>
  );
}
