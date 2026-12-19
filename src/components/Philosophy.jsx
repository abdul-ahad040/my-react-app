
import { useNavigate } from "react-router-dom";
const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
function Philosophy() {
  const navigate = useNavigate();
  const benefits = [
    {
      icon: "♧",
      title: "FAST SHIPPING",
      description: "Dispatch across Pakistan within 24–48 hours.",
    },
    {
      icon: "♢",
      title: "FINE FABRIC FOCUS",
      description: "Detailed composition and care guidance on each product page.",
    },
    {
      icon: "↻",
      title: "EASY RETURNS",
      description: "Hassle-free exchanges within 7 days of delivery.",
    },
    {
      icon: "♧",
      title: "DEDICATED SUPPORT",
      description: "Reach us via chat or email — we respond within hours.",
    },
  ];

  return (
    <>
      {/* Our Philosophy */}
      <section className="philosophy-section">

        <div className="philosophy-image">
          <img
            src={getImagePath("/philosophy.jpg")}
            alt="Qissa Wear fashion collection"
          />
        </div>

        <div className="philosophy-content">

          <span className="philosophy-label">
            OUR PHILOSOPHY
          </span>

          <h2>Every Thread Tells a Story</h2>

          <p>
            Qissa is an Urdu word meaning <em>story</em>.
            Every piece we carry has one — from the artisan
            who wove the fabric to the moment you make it your own.
          </p>

          <p>
            We collaborate with mills across Pakistan that share
            our obsession with quality — sourcing lawn from Punjab,
            chiffon from Karachi, and khaddar from Faisalabad.
            Each fabric is selected for its hand feel, drape,
            and endurance through seasons.
          </p>

          <p>
            Our edit is intentionally curated — fewer styles,
            better quality, stronger character. We believe
            fashion should feel personal, not overwhelming.
          </p>

          <a className="philosophy-btn" onClick={() => navigate("/explore", { state: { image: "/philosophy.jpg" } })} style={{ cursor: "pointer" }}>
            EXPLORE THE COLLECTION →
          </a>

        </div>

      </section>

      {/* Service Benefits */}
      <section className="benefits-section">

        {benefits.map((benefit, index) => (

          <div className="benefit-item" key={index}>

            <span className="benefit-icon">
              {benefit.icon}
            </span>

            <h4>{benefit.title}</h4>

            <p>{benefit.description}</p>

          </div>

        ))}

      </section>
    </>
  );
}

export default Philosophy;
