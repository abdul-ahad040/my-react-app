import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  const shipping = cartSubtotal > 0 ? (cartSubtotal > 10000 ? 0 : 250) : 0;
  const total = cartSubtotal + shipping;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Invalid email format";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const order = {
      id: "QW" + Date.now().toString().slice(-8),
      items: cart,
      customer: form,
      subtotal: cartSubtotal,
      shipping,
      total,
      date: new Date().toISOString(),
    };
    sessionStorage.setItem("lastOrder", JSON.stringify(order));
    clearCart();
    navigate("/order-confirmation");
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your bag is empty</h2>
        <p>Add some products before checking out.</p>
        <Link to="/explore" className="checkout-shop-link">CONTINUE SHOPPING →</Link>
      </div>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-back" onClick={() => navigate(-1)}>
        <span>‹</span> BACK TO SHOPPING
      </div>

      <h1 className="checkout-title">CHECKOUT</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2>SHIPPING INFORMATION</h2>

          <div className="form-row">
            <div className="form-field">
              <label>Full Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-field">
              <label>Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Phone *</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="03XX-XXXXXXX" />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
            <div className="form-field">
              <label>City *</label>
              <input type="text" name="city" value={form.city} onChange={handleChange} placeholder="Islamabad" />
              {errors.city && <span className="form-error">{errors.city}</span>}
            </div>
          </div>

          <div className="form-field">
            <label>Address *</label>
            <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="House #, Street, Area" />
            {errors.address && <span className="form-error">{errors.address}</span>}
          </div>

          <div className="form-field">
            <label>Order Notes (Optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any special instructions for delivery" rows="3" />
          </div>

          <button type="submit" className="checkout-place-order">
            PLACE ORDER
          </button>
          <p className="checkout-demo-note">
            This is a frontend demonstration. No real payment is processed.
          </p>
        </form>

        <div className="checkout-summary">
          <h2>ORDER SUMMARY</h2>

          <div className="checkout-items">
            {cart.map((item) => (
              <div className="checkout-item" key={item.cartKey}>
                <img src={item.image} alt={item.name} />
                <div className="checkout-item-info">
                  <h3>{item.name}</h3>
                  <p>Qty: {item.quantity}{item.size && ` • Size: ${item.size}`}</p>
                  <strong>Rs. {(Number(String(item.price).replace(/,/g, "")) * item.quantity).toLocaleString("en-PK")}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-totals">
            <div className="checkout-total-row">
              <span>Subtotal</span>
              <span>Rs. {cartSubtotal.toLocaleString("en-PK")}</span>
            </div>
            <div className="checkout-total-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : `Rs. ${shipping}`}</span>
            </div>
            <div className="checkout-total-row checkout-grand-total">
              <span>Total</span>
              <strong>Rs. {total.toLocaleString("en-PK")}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;