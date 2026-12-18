import { Link } from "react-router-dom";
import "./order-confirmation.css";

function OrderConfirmation() {
  const orderRaw = sessionStorage.getItem("lastOrder");
  const order = orderRaw ? JSON.parse(orderRaw) : null;

  if (!order) {
    return (
      <div className="order-conf-empty">
        <h2>No recent order found</h2>
        <Link to="/explore" className="order-conf-link">CONTINUE SHOPPING →</Link>
      </div>
    );
  }

  return (
    <section className="order-conf-page">
      <div className="order-conf-icon">✓</div>
      <h1>ORDER CONFIRMED</h1>
      <p className="order-conf-subtitle">
        Thank you, {order.customer.name}! Your order has been placed successfully.
      </p>

      <div className="order-conf-details">
        <div className="order-conf-info-row">
          <span>Order Number</span>
          <strong>#{order.id}</strong>
        </div>
        <div className="order-conf-info-row">
          <span>Order Date</span>
          <strong>{new Date(order.date).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}</strong>
        </div>
        <div className="order-conf-info-row">
          <span>Shipping To</span>
          <strong>{order.customer.city}</strong>
        </div>
        <div className="order-conf-info-row">
          <span>Total Amount</span>
          <strong>Rs. {order.total.toLocaleString("en-PK")}</strong>
        </div>
      </div>

      <div className="order-conf-items">
        <h2>ORDER ITEMS ({order.items.length})</h2>
        {order.items.map((item) => (
          <div className="order-conf-item" key={item.cartKey}>
            <img src={item.image} alt={item.name} />
            <div className="order-conf-item-info">
              <h3>{item.name}</h3>
              <p>Qty: {item.quantity}{item.size && ` • Size: ${item.size}`}</p>
              <strong>Rs. {(Number(String(item.price).replace(/,/g, "")) * item.quantity).toLocaleString("en-PK")}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="order-conf-actions">
        <Link to="/" className="order-conf-link-btn">RETURN HOME</Link>
        <Link to="/explore" className="order-conf-link-btn primary">CONTINUE SHOPPING</Link>
      </div>

      <p className="order-conf-note">
        This is a frontend demonstration. No real order has been placed or payment processed.
      </p>
    </section>
  );
}

export default OrderConfirmation;