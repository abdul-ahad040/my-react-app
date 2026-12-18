
import './ContactHero.css';

function ContactHero() {
  return (
    <section className="contact-hero">

      <video
        className="contact-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/contact-video.mp4" type="video/mp4" />
      </video>

      <div className="contact-overlay"></div>

      <div className="contact-hero-content">

        <span>GET IN TOUCH</span>

        <h1>
          We'd Love to Hear Your
          <br />
          Qissa.
        </h1>

        <p>
          Whether you have a question about your order,
          need styling advice, or just want to say hello —
          we're here for you.
        </p>

      </div>

    </section>
  );
}

export default ContactHero;
