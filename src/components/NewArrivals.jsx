import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { products } from "../data/products";

const newArrivalIds = [9, 10, 11, 12, 13, 14, 15, 16];
const newArrivals = products.filter((p) => newArrivalIds.includes(p.id));

function NewArrivals() {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  return (
    <section className="new-arrivals">
      <div className="arrivals-heading">
        <div>
          <span>FRESH DROPS</span>
          <h2>New Arrivals</h2>
        </div>
        <a onClick={() => navigate("/explore")} style={{ cursor: "pointer" }}>VIEW ALL →</a>
      </div>

      <div className="product-grid">
        {newArrivals.map((product) => (
          <div
            className="product-card"
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            style={{ cursor: "pointer" }}
          >
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <button
                className={`wishlist-btn ${isInWishlist(product.id) ? "liked" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product);
                }}
              >
                {isInWishlist(product.id) ? "♥" : "♡"}
              </button>

              <button
                className="quick-add"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
              >
                + QUICK ADD
              </button>
            </div>

            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3>{product.name}</h3>
              <p>Rs.{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default NewArrivals;
