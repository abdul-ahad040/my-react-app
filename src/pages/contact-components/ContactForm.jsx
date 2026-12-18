
import './ContactForm.css';

function ContactForm() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Your message has been submitted!');
  };

  return (
    <section className="contact-form-section">

      {/* LEFT SIDE - CONTACT FORM */}
      <div className="contact-form-left">

        <span className="form-label">SEND US A MESSAGE</span>

        <h2>We're Here to Help</h2>

        <p className="form-description">
          Fill in the form and our team will get back
          to you within 24 hours.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-row">

            <div className="form-group">
              <label>NAME *</label>
              <input
                type="text"
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label>EMAIL *</label>
              <input
                type="email"
                placeholder="your@email.com"
                required
              />
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>PHONE (OPTIONAL)</label>
              <input
                type="tel"
                placeholder="+92 300 123 4567"
              />
            </div>

            <div className="form-group">
              <label>SUBJECT *</label>
              <input
                type="text"
                placeholder="How can we help?"
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label>MESSAGE *</label>
            <textarea
              placeholder="Tell us more about your inquiry..."
              required
            />
          </div>

          <button type="submit" className="send-message">
            SEND MESSAGE ↗
          </button>

        </form>

      </div>

      {/* RIGHT SIDE - GOOGLE MAP */}
      <div className="contact-map">

        <iframe
          src="https://www.google.com/maps?q=F-10+Markaz+Islamabad&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          title="Qissa Store Location"
        ></iframe>

        <div className="map-information">
          <div className="map-location-icon">♧</div>

          <h3>Visit Our Store</h3>

          <p>
            F-10 Markaz<br />
            Islamabad, Pakistan
          </p>

          <hr />

          <p className="map-hours">
            <strong>Monday – Saturday:</strong> 10:00 AM – 9:00 PM
            <br />
            <strong>Sunday:</strong> Closed
          </p>
        </div>

      </div>

    </section>
  );
}

export default ContactForm;
