
import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for subscribing to Lumière Beauty!");

    setEmail("");
  };

  return (
    <section className="newsletter" id="contact">
      <div className="newsletter-content">
        <p className="eyebrow">STAY BEAUTIFUL</p>

        <h2>A Little Beauty In Your Inbox</h2>

        <p>
          Subscribe for beauty tips, new arrivals
          and exclusive offers.
        </p>

        <form className="subscribe" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">SUBSCRIBE</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
