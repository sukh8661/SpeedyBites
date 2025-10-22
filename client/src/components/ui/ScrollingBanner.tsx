import React from 'react';

interface ScrollingBannerProps {
  className?: string;
  speed?: number;
}

export const ScrollingBanner: React.FC<ScrollingBannerProps> = ({ 
  className = "",
  speed = 60
}) => {
  const messages = [
    "30% OFF on your first order",
    "Lightning Fast Delivery in 30 mins",
    "Fresh Food • Zero Compromises", 
    "Free delivery on orders above ₹299",
    "Rated #1 Food Delivery App",
    "Authentic Indian Flavors",
    "SpeedyBites - Where Speed Meets Taste",
    "100% Safe & Hygienic",
    "Order Now • Pay Later Available",
    "Join 1M+ Happy Customers",
    "From Kitchen to Your Door in Minutes",
    "Flat ₹50 off on UPI payments"
  ];

  const duplicatedMessages = [...messages, ...messages];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap"
        rel="stylesheet"
      />
      
      <div className={`w-screen relative bg-gradient-to-b from-slate-50 via-gray-50 to-neutral-50 py-3 md:py-6 overflow-hidden left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] ${className}`}>
        <div 
          className="flex whitespace-nowrap animate-scroll"
          style={{
            animation: `scroll-left ${speed}s linear infinite`,
            width: 'fit-content',
            fontFamily: 'Nanum Myeongjo, serif'
          }}
        >
          {duplicatedMessages.map((message, index) => (
            <span
              key={index}
              className="inline-flex items-center mx-6 md:mx-12 text-orange-600 text-lg md:text-2xl tracking-wide"
              style={{ fontFamily: 'Nanum Myeongjo, serif', fontWeight: 400 }}
            >
              {message}
            </span>
          ))}
        </div>

        <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-slate-50 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-neutral-50 to-transparent pointer-events-none z-10" />

        <style jsx>{`
          @import url('https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap');
          
          @keyframes scroll-left {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-scroll {
            animation: scroll-left ${speed}s linear infinite;
            font-family: 'Nanum Myeongjo', serif;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </>
  );
};
