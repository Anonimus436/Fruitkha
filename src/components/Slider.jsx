import React, { useState, useEffect, useRef } from 'react';

const Slider = ({ interval = 3000 }) => {
  const slides = [
    {
      id: 1,
      image: '/avatar1.png',
      name: 'Saria Hakim',
      role: 'Local shop owner',
      quote:
        'Sed ut perspiciatis unde omnis iste natus error veritatis et quasi architecto beatae vitae dict eaque ipsa quae ab illo inventore Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium',
      comma : ',,' 
    },
    {
      id: 2,
      image: '/avatar2.png',
      name: 'David Niph',
      role: 'Local shop owner',
      quote:
        'Sed ut perspiciatis unde omnis iste natus error veritatis et quasi architecto beatae vitae dict eaque ipsa quae ab illo inventore Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.',
      comma : ',,' 
    },
    {
      id: 3,
      image: '/avatar3.png',
      name: 'Jacop Sikim',
      role: 'Local shop owner',
      quote:
        'Sed ut perspiciatis unde omnis iste natus error veritatis et quasi architecto beatae vitae dict eaque ipsa quae ab illo inventore Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.',
      comma : ',,' 
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (slides.length <= 1) return;

    if (intervalRef.current) clearInterval(intervalRef.current);

    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      }, interval);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, interval, slides.length]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg py-8 bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides wrapper */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full shrink-0 flex flex-col items-center px-6"
          >
            <img
              src={slide.image}
              alt={`${slide.name}`}
              className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover shadow-lg"
              draggable="false"
            />

            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              {slide.name}
            </h3>
            <p className="text-sm text-gray-500">{slide.role}</p>

            <p className="mt-6 text-center text-gray-400 italic max-w-2xl">
              "{slide.quote}"
            </p>

            <p className='text-gray-500 p-5 font-bold text-5xl'>{slide.comma}</p>
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition-colors ${
              idx === currentIndex ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
