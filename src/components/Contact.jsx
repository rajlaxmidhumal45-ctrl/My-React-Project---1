function Contact() {
  return (
    <main className="page">
      <section className="page-header">
        <p className="small-title">GET IN TOUCH</p>

        <h1>Contact Us</h1>

        <p>Have a question about your next trip? Send us a message.</p>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <h2>Let's Plan Your Trip</h2>

          <p>We would love to help you plan your next adventure.</p>

          <div className="contact-item">
            <strong>📍 Location</strong>

            <p>Pune, Maharashtra, India</p>
          </div>

          <div className="contact-item">
            <strong>📞 Phone</strong>

            <p>+91 98765 43210</p>
          </div>

          <div className="contact-item">
            <strong>✉️ Email</strong>

            <p>hello@travelgo.com</p>
          </div>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <input type="text" placeholder="Destination" />

          <textarea rows="6" placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
