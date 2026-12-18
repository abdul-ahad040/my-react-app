
import './OurFoundations.css';

function OurFoundations() {
  return (
    <section className="foundations">

      <div className="foundations-heading">
        <span>WHAT WE BELIEVE</span>
        <h2>Our Foundations</h2>
      </div>

      <div className="foundations-grid">

        <div className="foundation-card">
          <div className="foundation-icon">♧</div>
          <h3>Premium Fabrics</h3>
          <p>
            Handpicked textiles from Pakistan’s finest mills —
            lawn, chiffon, silk, and khaddar selected for
            quality and feel.
          </p>
        </div>

        <div className="foundation-card">
          <div className="foundation-icon">✧</div>
          <h3>Thoughtful Craftsmanship</h3>
          <p>
            Every piece reflects the skill of artisans who
            bring generations of expertise to every stitch
            and embellishment.
          </p>
        </div>

        <div className="foundation-card">
          <div className="foundation-icon">♢</div>
          <h3>Designed for Every Occasion</h3>
          <p>
            From casual daywear to formal celebrations,
            our edit is curated to dress life’s full
            spectrum of moments.
          </p>
        </div>

      </div>

    </section>
  );
}

export default OurFoundations;
