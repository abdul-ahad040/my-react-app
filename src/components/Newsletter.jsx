
import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email.");
      return;
    }

    setMessage("Thank you for subscribing to Qissa!");
    setEmail("");
  };

  return (
    <section className="newsletter-section">

      <span className="newsletter-label">
        STAY CONNECTED
      </span>

      <h2>Join the Qissa Edit</h2>

      <p className="newsletter-description">
        Be the first to know about new collections, exclusive
        previews, and fabric stories from our partners across Pakistan.
      </p>

      <form className="newsletter-form" onSubmit={handleSubscribe}>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          SUBSCRIBE →
        </button>

      </form>

      {message && (
        <p className="newsletter-message">
          {message}
        </p>
      )}

      <p className="newsletter-note">
        No spam. Unsubscribe anytime. We respect your inbox
        as much as our fabrics.
      </p>

    </section>
  );
}

export default Newsletter;
