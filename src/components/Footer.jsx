function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>TravelGo</h2>

          <p>Explore the world. Create memories.</p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/destinations">Destinations</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>

          <ul>
            <li>
              <p>Pune, Maharashtra</p>
            </li>
            <li>
              <a href="tel:+919876543210">+91 98765 43210</a>
            </li><br/>
            <li>
              <a href="mailto:hello@travelgo.com">hello@travelgo.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">© 2026 TravelGo. All Rights Reserved.</div>
    </footer>
  );
}

export default Footer;
