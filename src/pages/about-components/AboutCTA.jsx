
import { Link } from 'react-router-dom';
import './AboutCTA.css';

function AboutCTA() {
  return (
    <section className="about-cta">

      <span className="cta-label">
        BEGIN YOUR JOURNEY
      </span>

      <h2>Begin Your Qissa.</h2>

      <p>
        Explore our collection and find the pieces
        that speak to your story.
      </p>

      <Link to="/" className="cta-button">
        SHOP NOW <span>→</span>
      </Link>

    </section>
  );
}

export default AboutCTA;
