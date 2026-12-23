import { Link } from "react-router-dom";

const places = [
  {
    name: "Paris",
    country: "France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    description:
      "Discover beautiful streets, famous landmarks and amazing food.",
  },

  {
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    description: "Relax on beautiful beaches and explore tropical landscapes.",
  },

  {
    name: "Dubai",
    country: "UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    description:
      "Experience modern architecture, shopping and desert adventures.",
  },

  {
    name: "Switzerland",
    country: "Europe",
    image:
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=800&q=80",
    description: "Enjoy mountains, lakes and beautiful natural scenery.",
  },

  {
    name: "Santorini",
    country: "Greece",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    description: "Explore the beautiful island and enjoy its amazing views.",
  },

  {
    name: "London",
    country: "United Kingdom",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    description: "Visit historic places, museums and famous city landmarks.",
  },
];

function Destinations() {
  return (
    <main className="page">
      <section className="page-header">
        <p className="small-title">EXPLORE</p>

        <h1>Popular Destinations</h1>

        <p>Find your next beautiful destination.</p>
      </section>

      <section className="destination-section">
        <div className="destination-grid">
          {places.map((place) => (
            <div className="destination-card" key={place.name}>
              <img src={place.image} alt={place.name} />

              <div className="destination-content">
                <p className="country">{place.country}</p>

                <h2>{place.name}</h2>

                <p>{place.description}</p>

                <Link to="/contact">Plan Your Trip →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Destinations;
