import { Link } from "react-router-dom";
import { Star, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../services/api";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, thumbnail, rating, category } = product;

  return (
    <article className="product-card">
      <Link to={`/product/${id}`} className="product-image-wrap">
        <img src={thumbnail} alt={title} loading="lazy" />
        <span className="product-category">{category}</span>
      </Link>
      <div className="product-info">
        <Link to={`/product/${id}`} className="product-title">{title}</Link>
        <div className="rating"><Star size={14} fill="currentColor" /> {rating?.toFixed(1) ?? "New"}</div>
        <div className="product-card-bottom">
          <strong>{formatPrice(price)}</strong>
          <button className="icon-button add-button" onClick={() => addToCart(product)} aria-label={`Add ${title} to cart`}>
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}