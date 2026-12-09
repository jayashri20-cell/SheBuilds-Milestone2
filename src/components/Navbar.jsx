
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">✦</span>
        ShopEase
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </div>

      <Link to="/cart" className="cart-button">
        🛒 <span>Cart</span>
        <span className="cart-count">{cartCount}</span>
      </Link>
    </nav>
  );
}

export default Navbar;
