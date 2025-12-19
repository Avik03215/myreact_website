import { useState, useEffect, useRef } from "react";
import sliderImg1 from "../assets/Slider1.jpg";
import sliderImg2 from "../assets/Slider2.jpg";
import sliderImg3 from "../assets/Slider3.jpg"; // local image
import "./Slider.css";

const Slider = () => {
  const images = [
    sliderImg1,
    sliderImg2,
    sliderImg3,
  
  ];

  const [current, setCurrent] = useState(0);
  const startX = useRef(0);
  const endX = useRef(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Swipe support for mobile
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    endX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (startX.current - endX.current > 50) nextSlide();
    if (endX.current - startX.current > 50) prevSlide();
  };

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div
      className="slider"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <img src={images[current]} alt="slide" className="slider-image" />

      <button className="nav left" onClick={prevSlide}>
        ❮
      </button>
      <button className="nav right" onClick={nextSlide}>
        ❯
      </button>

      <div className="indicators">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
