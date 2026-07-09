import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const products = [
  {
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: "KSh 2,350 / crate",
    location: "Kirinyaga",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Yellow Maize",
    category: "Grains",
    price: "KSh 5,400 / sack",
    location: "Trans Nzoia",
    image:
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Hass Avocados",
    category: "Fruits",
    price: "KSh 3,100 / box",
    location: "Murang'a",
    image:
      "https://images.unsplash.com/photo-1601039641847-7857b994d704?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Seed Potatoes",
    category: "Farm Inputs",
    price: "KSh 4,250 / bag",
    location: "Nyandarua",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Green Cabbages",
    category: "Vegetables",
    price: "KSh 1,800 / dozen",
    location: "Kiambu",
    image:
      "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Dairy Milk",
    category: "Dairy",
    price: "KSh 72 / litre",
    location: "Nakuru",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Arabica Coffee",
    category: "Cash Crops",
    price: "KSh 680 / kg",
    location: "Nyeri",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Fresh Bananas",
    category: "Fruits",
    price: "KSh 1,250 / bunch",
    location: "Kisii",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80",
  },
];

export default function Landing() {
  const { user, logout } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  return (
    <section className="landing">
      <nav className="top-nav" aria-label="Dashboard navigation">
        <Link className="nav-brand" to="/landing">
          <span>EN</span>
          E-Farm Nexus
        </Link>
        <div className="nav-links">
          <a href="#market">Market</a>
          <a href="#insights">Insights</a>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <div className="nav-actions">
          <span className="cart-pill">Cart: {cartCount}</span>
          <button className="ghost" onClick={logout}>
            Log out
          </button>
        </div>
      </nav>

      <header className="market-hero">
        <div>
          <p className="eyebrow">efarm market</p>
          <h1>Kenya's farm produce dashboard</h1>
          <p className="muted">
            Welcome back, {user?.username}. Source fresh produce, compare farm
            supply, and build your order in Kenya shillings.
          </p>
          <div className="hero-actions">
            <a className="button-link" href="#market">
              Browse products
            </a>
            <Link className="button-link secondary" to="/dashboard">
              View dashboard
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <span>Today's volume</span>
          <strong>18.4 tonnes</strong>
          <p>Fresh produce listed across verified Kenyan farms.</p>
        </div>
      </header>

      <div className="stats-grid" id="insights" aria-label="Market insights">
        <article>
          <span>Active suppliers</span>
          <strong>126</strong>
        </article>
        <article>
          <span>County coverage</span>
          <strong>18</strong>
        </article>
        <article>
          <span>Orders today</span>
          <strong>342</strong>
        </article>
      </div>

      <div className="section-heading" id="market">
        <div>
          <p className="eyebrow">available produce</p>
          <h2>Fresh agricultural products</h2>
        </div>
        <span>Prices shown in KSh</span>
      </div>

      <div className="product-grid" aria-label="Agricultural products">
        {products.map((product) => (
          <article className="product-card" key={product.name}>
            <img src={product.image} alt={product.name} />
            <div className="product-card__body">
              <span>{product.category}</span>
              <h2>{product.name}</h2>
              <small>{product.location}</small>
              <p>{product.price}</p>
              <button
                type="button"
                onClick={() => setCartCount((count) => count + 1)}
              >
                Add to cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
