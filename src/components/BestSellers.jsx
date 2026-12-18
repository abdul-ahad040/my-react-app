import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { products } from "../data/products";

const bestSellerIds = [1, 2, 3, 4, 5, 6, 7, 8];
const bestSellers = products.filter((p) => bestSellerIds.includes(p.id));

function BestSellers() {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  return (
    <section className="best-sellers">
      <div className="best-heading">
        <div>
          <span className="best-label">BEST SELLERS</span>
          <h2>Most Loved This Week</h2>
          <p>The styles our customers keep coming back for.</p>
        </div>
        <a onClick={() => navigate("/explore")} style={{ cursor: "pointer" }}>VIEW ALL PRODUCTS →</a>
      </div>

      <div className="best-grid">
        {bestSellers.map((product) => (
          <div
            className="best-card"
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            style={{ cursor: "pointer" }}
          >
            <div className="best-image">
              <img src={product.image} alt={product.name} />

              <div className="best-badges">
                {product.discount && (
                  <span className="discount-badge">{product.discount}</span>
                )}
                {product.stock && (
                  <span className="stock-badge">{product.stock}</span>
                )}
              </div>

              <button
                className={`best-wishlist ${isInWishlist(product.id) ? "liked" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product);
                }}
              >
                {isInWishlist(product.id) ? "♥" : "♡"}
              </button>

              <button
                className="best-quick-add"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
              >
                + QUICK ADD
              </button>
            </div>

            <div className="best-info">
              <span className="best-category">{product.category}</span>
              <h3>{product.name}</h3>
              <div className="best-price">
                <strong>Rs.{product.price}</strong>
                {product.oldPrice && <del>Rs.{product.oldPrice}</del>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestSellers;
