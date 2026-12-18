
import './AboutHero.css';
import { useNavigate } from "react-router-dom";

function AboutHero() {
  const navigate = useNavigate();

  return (
    <section className="about-hero">

      <div className="about-hero-overlay"></div>

      <div className="about-hero-content">

        <span>ABOUT QISSA</span>

        <h1>
          Every Outfit Has a Qissa.
        </h1>

        <p>
          Qissa celebrates timeless Pakistani fashion
          with modern elegance — weaving together
          heritage textiles, contemporary design,
          and everyday sophistication.
        </p>

        <button onClick={() => navigate("/explore")}>
          EXPLORE COLLECTION →
        </button>

      </div>

    </section>
  );
}

export default AboutHero;
