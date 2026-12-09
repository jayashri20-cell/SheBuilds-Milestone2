
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">✦ YOUR STYLE, YOUR WAY</span>

          <h1>
            Discover Your
            <br />
            <span>Perfect Style.</span>
          </h1>

          <p>
            Explore our collection of amazing products.
            Find your favourites and make every purchase special.
          </p>

          <Link to="/products" className="shop-now-btn">
            Explore Products →
          </Link>

          <div className="hero-stats">
            <div>
              <h3>100%</h3>
              <span>Quality Products</span>
            </div>

            <div>
              <h3>Easy</h3>
              <span>Shopping Experience</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700"
              alt="Fashion collection"
            />
          </div>

          <div className="floating-card">
            ✨ Find your favourites
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
