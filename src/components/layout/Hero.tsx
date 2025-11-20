import { useState, useEffect } from 'react';

const banners = [
  {
    id: 1,
    title: 'Welcome to Booky',
  },
  {
    id: 2,
    title: 'Discover Great Books',
  },
  {
    id: 3,
    title: 'Read Anytime, Anywhere',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mb-6 md:mb-8">
      {/* Banner */}
      <div className="relative h-[200px] md:h-[555px] bg-transparent rounded-2xl md:rounded-3xl overflow-clip">
        {/* Background SVG */}
        <img
          src="/Hero.svg"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1
            className="text-2xl md:text-5xl lg:text-7xl font-bold text-[#6597E8] text-center w-full"
            style={{
              textShadow: '0 2px 20px rgba(255, 255, 255, 0.3)',
              WebkitTextStroke: '3px white',
              paintOrder: 'stroke fill',
            }}
          >
            {banners[currentSlide].title}
          </h1>
        </div>
      </div>

      {/* Carousel Dots */}
      <div className="flex justify-center gap-2 mt-4 md:mt-6">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'w-8 bg-blue-600'
                : 'w-2 bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
