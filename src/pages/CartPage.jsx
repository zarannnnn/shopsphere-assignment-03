import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../services/api";

export default function CartPage() {
  const { items, subtotal, shipping, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (items.length === 0) {
    return <section className="container empty-cart state-card page-state"><div className="empty-icon"><ShoppingBag size={28} /></div><h2>Your bag is taking a break</h2><p>Looks like you haven't added anything yet.</p><Link to="/" className="button">Start exploring <ArrowRight size={17} /></Link></section>;
  }

  return (
    <section className="container cart-section">
      <div className="section-heading">
        <div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping bag</h1><p>{items.length} different products in your bag</p></div>
        <button className="clear-button" onClick={clearCart}>Clear bag</button>
      </div>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-item-info">
                <span className="product-category-text">{item.category}</span>
                <h3>{item.title}</h3>
                <strong>{formatPrice(item.price)}</strong>
                <div className="quantity-control compact">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
                </div>
              </div>
              <div className="cart-item-end"><strong>{formatPrice(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}><Trash2 size={17} /></button></div>
            </article>
          ))}
        </div>
        <aside className="order-panel">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <div className="summary-line"><span>Shipping</span><strong>{shipping === 0 ? "Free" : formatPrice(shipping)}</strong></div>
          <p className="shipping-note">{subtotal >= 100 ? "You've unlocked free shipping." : `Add ${formatPrice(100 - subtotal)} more for free shipping.`}</p>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h3>Checkout inquiry</h3>
            <label>Your name<input name="name" value={form.name} onChange={handleChange} required minLength={2} placeholder="Full name" /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" /></label>
            <label>Message<textarea name="message" value={form.message} onChange={handleChange} rows="3" placeholder="Any delivery notes? (optional)" /></label>
            <button className="button checkout-button" type="submit">Submit inquiry <ArrowRight size={17} /></button>
            {submitted && <p className="form-success" role="status">Thanks, {form.name}! Your demo inquiry has been recorded on this page.</p>}
          </form>
          <p className="demo-note">Demo project: no payment is collected and no order is sent to a server.</p>
        </aside>
      </div>
    </section>
  );
}