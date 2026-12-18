import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { products } from "../data/products";

const trendingIds = [1, 2, 5, 6];
const trendingProducts = products.filter((p) => trendingIds.includes(p.id));

function TrendingProducts() {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [startIndex, setStartIndex] = useState(0);

  const visible = trendingProducts.slice(startIndex, startIndex + 4);
  const showNext = trendingProducts.length > startIndex + 4;
  const showPrev = startIndex > 0;

  return (
    <section className="trending-section">
      <div className="trending-heading">
        <span className="trending-label">TRENDING</span>
        <h2>Trending This Week</h2>
        <p>The styles everyone is adding to their cart right now.</p>
      </div>

      <div className="trending-navigation">
        <div className="trending-arrows">
          <button
            aria-label="Previous products"
            onClick={() => setStartIndex(Math.max(0, startIndex - 1))}
            style={{ opacity: showPrev ? 1 : 0.4, cursor: showPrev ? "pointer" : "default" }}
          >‹</button>
          <button
            aria-label="Next products"
            onClick={() => setStartIndex(Math.min(trendingProducts.length - 4, startIndex + 1))}
            style={{ opacity: showNext ? 1 : 0.4, cursor: showNext ? "pointer" : "default" }}
          >›</button>
        </div>
        <a onClick={() => navigate("/explore")} style={{ cursor: "pointer" }}>VIEW ALL →</a>
      </div>

      <div className="trending-grid">
        {visible.map((product) => (
          <div
            className="trending-card"
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            style={{ cursor: "pointer" }}
          >
            <div className="trending-image">
              <img src={product.image} alt={product.name} />

              <div className="trending-badges">
                {product.discount && (
                  <span className="trending-discount">{product.discount}</span>
                )}
                {product.stock && (
                  <span className="trending-stock">{product.stock}</span>
                )}
              </div>

              <button
                className={`trending-wishlist ${isInWishlist(product.id) ? "liked" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product);
                }}
              >
                {isInWishlist(product.id) ? "♥" : "♡"}
              </button>

              <button
                className="trending-quick-add"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
              >
                + QUICK ADD
              </button>
            </div>

            <div className="trending-info">
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <div className="trending-price">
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

export default TrendingProducts;
