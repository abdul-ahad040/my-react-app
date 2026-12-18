import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/hero.png";
import heroimg2 from "../assets/heroimg2.png";

function Hero() {

  const navigate = useNavigate();

  const slides = [
    {
      image: heroImage,
      label: "VOLUME I / NEW ARRIVALS",
      title: "Fashion That Feels Curated, Not Crowded"
    },
    {
      image: heroimg2,
      label: "VOLUME II / NEW SEASON",
      title: "Discover Your New Season Style"
    }
  ];

  // Automatic Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        (prev + 1) % slides.length
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length]);


  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      (prev + 1) % slides.length
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <section className="hero-section">

      <img
        src={slide.image}
        alt="Qissa Wear Fashion"
        className="hero-image"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-label">
          {slide.label}
        </span>

        <h1>{slide.title}</h1>

        <button className="hero-btn" onClick={() => navigate("/explore", { state: { image: slide.image } })}>
          EXPLORE COLLECTION →
        </button>

      </div>

      <button
        className="hero-arrow left-arrow"
        onClick={prevSlide}
      >
        ‹
      </button>

      <button
        className="hero-arrow right-arrow"
        onClick={nextSlide}
      >
        ›
      </button>

      <div className="hero-dots">
        {slides.map((item, index) => (
          <span
            key={index}
            className={currentSlide === index ? "active" : ""}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>

    </section>
  );
}

export default Hero;
