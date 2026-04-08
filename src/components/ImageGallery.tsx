import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import h1 from "@/assets/helmet-1.png";
import h2 from "@/assets/helmet-2.png";
import h3 from "@/assets/helmet-3.png";
import h4 from "@/assets/helmet-4.png";
import h5 from "@/assets/helmet-5.png";
import h6 from "@/assets/helmet-6.png";
import h7 from "@/assets/helmet-7.png";
import h8 from "@/assets/helmet-8.png";
import h9 from "@/assets/helmet-9.png";
import h10 from "@/assets/helmet-10.png";

export const images = [h1, h2, h3, h4, h5, h6, h7, h8, h9, h10];

let currentImageIndex = 0;
export function getCurrentImage() {
  return images[currentImageIndex];
}

export function ImageGallery() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [animating, setAnimating] = useState(false);
  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const updateCurrent = (index: number, dir: "left" | "right") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setCurrent(index);
    currentImageIndex = index;
    setTimeout(() => setAnimating(false), 250);
  };

  const next = () => updateCurrent((current + 1) % images.length, "right");
  const prev = () => updateCurrent((current - 1 + images.length) % images.length, "left");

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStart.current - touchEnd.current;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
  };

  return (
    <div className="relative bg-surface-elevated" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
      <div className="w-full aspect-square overflow-hidden">
        <img
          src={images[current]}
          alt={`Capacete vista ${current + 1}`}
          className="w-full h-full object-contain"
          width={800}
          height={800}
        />
      </div>
      <div className="absolute bottom-3 right-3 bg-foreground/70 text-surface-elevated text-xs font-semibold px-2.5 py-1 rounded-full">
        {current + 1}/{images.length}
      </div>
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-surface-elevated/80 backdrop-blur-sm rounded-full p-1.5 shadow-md active:scale-90 transition-transform"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-surface-elevated/80 backdrop-blur-sm rounded-full p-1.5 shadow-md active:scale-90 transition-transform"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>
    </div>
  );
}