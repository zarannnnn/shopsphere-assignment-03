import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { getProducts, formatPrice } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();
    const loadProduct = async () => {
      setStatus("loading");
      try {
        const products = await getProducts(controller.signal);
        const selectedProduct = products.find((item) => item.id === Number(id));
        if (!selectedProduct) {
          setStatus("empty");
          return;
        }
        setProduct(selectedProduct);
        setStatus("success");
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load this product.");
          setStatus("error");
        }
      }
    };
    loadProduct();
    return () => controller.abort();
  }, [id]);

  if (status === "loading") return <div className="container state-card page-state"><span className="loader" /><h3>Loading product...</h3></div>;
  if (status === "error") return <div className="container state-card page-state"><h3>Something went wrong</h3><p>{error}</p><button className="button" onClick={() => window.location.reload()}>Try again</button></div>;
  if (status === "empty") return <div className="container state-card page-state"><h3>Product not found</h3><Link to="/" className="button">Back to store</Link></div>;

  return (
    <section className="container detail-section">
      <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to collection</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.images?.[0] || product.thumbnail} alt={product.title} /></div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating"><Star size={17} fill="currentColor" /> {product.rating?.toFixed(1) ?? "New"} <span>·</span> {product.stock > 0 ? `${product.stock} in stock` : "Check availability"}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">{formatPrice(product.price)}</div>
          <div className="purchase-row">
            <div className="quantity-control">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((value) => Math.min(99, value + 1))} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button className="button" onClick={() => addToCart(product, quantity)}><ShoppingBag size={17} /> Add to bag</button>
          </div>
          <div className="detail-note">Secure checkout experience · Cart saved on this device</div>
        </div>
      </div>
    </section>
  );
}