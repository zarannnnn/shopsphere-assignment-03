import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Store } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="brand" aria-label="ShopSphere home">
          <span className="brand-mark"><Store size={21} /></span>
          <span>Shop<span className="brand-accent">Sphere</span></span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end>Discover</NavLink>
          <NavLink to="/cart" className="cart-link">
            <ShoppingBag size={18} /> Cart
            <span className="cart-count">{itemCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}