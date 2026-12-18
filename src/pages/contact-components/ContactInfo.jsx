
import './ContactInfo.css';

function ContactInfo() {
  return (
    <section className="contact-info">

      <div className="contact-info-grid">

        <div className="contact-info-card">
          <div className="contact-info-icon">♧</div>
          <h3>PHONE</h3>
          <p>+92 300 123 4567</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">✉</div>
          <h3>EMAIL</h3>
          <p>hello@qissa-wear.com</p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">◷</div>
          <h3>BUSINESS HOURS</h3>
          <p>
            Monday – Saturday<br />
            10:00 AM – 9:00 PM<br />
            Sunday<br />
            Closed
          </p>
        </div>

        <div className="contact-info-card">
          <div className="contact-info-icon">♧</div>
          <h3>LOCATION</h3>
          <p>
            F-10 Markaz<br />
            Islamabad, Pakistan
          </p>
        </div>

      </div>

    </section>
  );
}

export default ContactInfo;
