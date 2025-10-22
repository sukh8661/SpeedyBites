"use client";

import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const FoodCarousel = () => {
  const images = [
    {
      src: "/images/Butter_Chicken.jpeg",
      alt: "Butter Chicken",
      title: "Butter Chicken",
      description: "Rich & creamy tomato-based chicken curry",
    },
    {
      src: "/images/Biryani.Avif",
      alt: "Biryani",
      title: "Hyderabadi Biryani",
      description: "Aromatic basmati rice with tender spiced meat",
    },
    {
      src: "/images/Masala_Dosa.avif",
      alt: "Masala Dosa",
      title: "Masala Dosa",
      description: "Crispy South Indian crepe with potato filling",
    },
    {
      src: "/images/pizza.jpg",
      alt: "Margherita Pizza",
      title: "Margherita Pizza",
      description: "Classic Italian pizza with fresh basil",
    },
    {
      src: "/images/Pav_Bhaji.jpeg",
      alt: "Pav Bhaji",
      title: "Pav Bhaji",
      description: "Mumbai's favorite spiced vegetable street food",
    },
    {
      src: "/images/Tandoori_Chicken.jpeg",
      alt: "Tandoori Chicken",
      title: "Tandoori Chicken",
      description: "Clay oven roasted chicken with aromatic spices",
    },
  ];

  return (
    <section className="w-screen bg-[#FFFAF2] pt-8 md:pt-16 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      {/* Header */}
      <div className="container mx-auto px-4 mb-8 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-semibold text-gray-800 mb-2 md:mb-4">
            Featured Delicacies
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the most loved dishes from our partner restaurants
          </p>
        </motion.div>
      </div>

      {/* Carousel */}
      <div className="w-screen overflow-hidden">
        <Carousel_006
          images={images}
          className="w-full"
          loop={true}
          showNavigation={true}
          showPagination={true}
        />
      </div>
    </section>
  );
};

interface Carousel_006Props {
  images: { src: string; alt: string; title: string; description?: string }[];
  className?: string;
  autoplay?: boolean;
  loop?: boolean;
  showNavigation?: boolean;
  showPagination?: boolean;
}

const Carousel_006 = ({
  images,
  className,
  autoplay = true,
  loop = true,
  showNavigation = true,
  showPagination = false,
}: Carousel_006Props) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!api) return;
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="relative">
      <Carousel
        setApi={setApi}
        className={cn("w-full overflow-visible", className)}
        opts={{
          loop,
          slidesToScroll: 1,
        }}
        plugins={
          autoplay
            ? [
                Autoplay({
                  delay: 2500,
                  stopOnInteraction: false,
                  stopOnMouseEnter: true,
                }),
              ]
            : []
        }
      >
        <CarouselContent className="flex h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] w-full -ml-0">
          {images.map((img, index) => (
            <CarouselItem
              key={index}
              className="relative flex h-[85%] w-full basis-[85%] sm:basis-[70%] md:basis-[50%] lg:basis-[35%] xl:basis-[25%] 2xl:basis-[20%] items-center justify-center px-2 sm:px-3 md:px-4"
            >
              <motion.div
                initial={false}
                animate={{
                  clipPath:
                    current !== index
                      ? "inset(10% 0 10% 0 round 1.5rem)"
                      : "inset(0 0 0 0 round 1.5rem)",
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="h-full w-full overflow-hidden rounded-2xl md:rounded-3xl"
              >
                <div className="relative h-full w-full border border-orange-200/20">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full scale-105 object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                      <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{img.title}</h3>
                      {img.description && (
                        <p className="text-xs sm:text-sm text-gray-200 opacity-90">
                          {img.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Navigation arrows - Hidden on mobile */}
      {showNavigation && !isMobile && (
        <>
          <button
            aria-label="Previous slide"
            onClick={() => api?.scrollPrev()}
            className="absolute left-4 md:left-8 z-30 rounded-full bg-white/95 hover:bg-white p-3 md:p-4 shadow-xl border border-orange-200/30 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            style={{
              top: "42%",
              transform: "translateY(-50%)",
            }}
          >
            <ChevronLeft className="text-orange-600 h-5 w-5 md:h-6 md:w-6" />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => api?.scrollNext()}
            className="absolute right-4 md:right-8 z-30 rounded-full bg-white/95 hover:bg-white p-3 md:p-4 shadow-xl border border-orange-200/30 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            style={{
              top: "42%",
              transform: "translateY(-50%)",
            }}
          >
            <ChevronRight className="text-orange-600 h-5 w-5 md:h-6 md:w-6" />
          </button>
        </>
      )}

      
    </div>
  );
};

export { FoodCarousel };
