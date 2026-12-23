function About() {
  return (
    <main className="page">
      <section className="page-header">
        <p className="small-title">ABOUT US</p>

        <h1>Travel With Confidence</h1>

        <p>
          We help travelers discover beautiful places and memorable experiences.
        </p>
      </section>

      <section className="about-section">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80"
            alt="Travel"
          />
        </div>

        <div className="about-content">
          <p className="small-title">OUR STORY</p>

          <h2>Your Journey Starts Here</h2>

          <p>
            TravelGo is a simple travel platform created for people who love
            discovering new places.
          </p>

          <p>
            From peaceful beaches to exciting cities, we want to make it easier
            for you to find your next adventure.
          </p>

          <p>
            Our goal is simple — help you travel, explore and create
            unforgettable memories.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
