import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* HERO */}

      <section className="hero">
        <div className="hero-content">
          <p className="small-title">EXPLORE THE WORLD</p>

          <h1>
            Discover Your
            <br />
            Next Adventure
          </h1>

          <p>
            Explore beautiful destinations, discover new experiences and create
            unforgettable memories.
          </p>

          <Link to="/destinations" className="main-btn">
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* FEATURES */}

      <section className="home-section">
        <p className="small-title">WHY TRAVEL WITH US</p>

        <h2>Make Every Journey Special</h2>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🌍</div>

            <h3>Beautiful Places</h3>

            <p>Discover amazing destinations around the world.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✈️</div>

            <h3>Easy Travel</h3>

            <p>Plan your journey easily and enjoy your trip.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📸</div>

            <h3>Great Memories</h3>

            <p>Experience new places and create wonderful memories.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
