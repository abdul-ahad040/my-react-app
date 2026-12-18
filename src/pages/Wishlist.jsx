import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./wishlist.css";

function Wishlist() {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist, moveToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your wishlist is empty</h2>
        <p>Save your favorite styles for later.</p>
        <Link to="/explore" className="wishlist-shop-link">EXPLORE PRODUCTS →</Link>
      </div>
    );
  }

  return (
    <section className="wishlist-page">
      <div className="wishlist-back" onClick={() => navigate(-1)}>
        <span>‹</span> BACK
      </div>

      <h1 className="wishlist-title">MY WISHLIST ({wishlist.length})</h1>

      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <div className="wishlist-card" key={item.id}>
            <div className="wishlist-card-image" onClick={() => navigate(`/product/${item.id}`)} style={{ cursor: "pointer" }}>
              <img src={item.image} alt={item.name} />
              <button
                className="wishlist-remove"
                onClick={() => removeFromWishlist(item.id)}
                aria-label="Remove from wishlist"
              >
                ✕
              </button>
            </div>
            <div className="wishlist-card-info">
              <span className="wishlist-category">{item.category}</span>
              <h3 onClick={() => navigate(`/product/${item.id}`)} style={{ cursor: "pointer" }}>{item.name}</h3>
              <strong className="wishlist-price">Rs.{item.price}</strong>
              <button
                className="wishlist-move-cart"
                onClick={() => moveToCart(item)}
              >
                MOVE TO CART
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Wishlist;