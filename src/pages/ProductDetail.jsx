import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProductById, getRelatedProducts, styleWithItems } from "../data/products";
import { useCart } from "../context/CartContext.jsx";
import "./productdetail.css";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const product = getProductById(id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [openPanel, setOpenPanel] = useState("description");
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedColor(0);
      setSelectedSize(null);
      setQuantity(1);
      setSizeError(false);
      const stored = JSON.parse(sessionStorage.getItem("recentlyViewed") || "[]");
      const filtered = stored.filter((p) => p.id !== product.id);
      setRecentlyViewed(filtered);
      const updated = [{ id: product.id, name: product.name, image: product.image, price: product.price, category: product.category }, ...filtered].slice(0, 4);
      sessionStorage.setItem("recentlyViewed", JSON.stringify(updated));
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="pdp-not-found">
        <p>Product not found.</p>
        <Link to="/explore">Back to Explore</Link>
      </div>
    );
  }

  const thumbnails = [product.image, "/products/bestseller-2.jpg", "/products/bestseller-5.jpg", "/products/bestseller-6.jpg"];
  const related = getRelatedProducts(id, 4);
  const sizes = ["S", "M", "L", "XL"];

  const panels = [
    { key: "description", title: "DESCRIPTION", content: product.description },
    { key: "care", title: "FABRIC & CARE", content: `${product.fabric} fabric. ${product.care}` },
    { key: "delivery", title: "DELIVERY INFORMATION", content: "Dispatch within 24-48 hours. Free shipping across Pakistan. Delivery in 3-5 business days." },
    { key: "returns", title: "RETURN POLICY", content: "Hassle-free exchanges within 7 days of delivery. Items must be unworn with original tags attached." },
  ];

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate("/checkout");
  };

  return (
    <section className="pdp-page">
      <div className="pdp-back" onClick={() => navigate(-1)}>
        <span>‹</span> BACK TO {product.category}
      </div>

      <div className="pdp-main">
        <div className="pdp-gallery">
          <div className="pdp-main-image">
            <img src={thumbnails[activeImage]} alt={product.name} />
          </div>
          <div className="pdp-thumbnails">
            {thumbnails.map((img, idx) => (
              <div
                key={idx}
                className={`pdp-thumb ${activeImage === idx ? "active" : ""}`}
                onClick={() => setActiveImage(idx)}
              >
                <img src={img} alt={`View ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <span className="pdp-brand">{product.brand}</span>
          <h1 className="pdp-title">{product.name}</h1>

          <div className="pdp-price-row">
            <strong className="pdp-price">Rs.{product.price}</strong>
            {product.oldPrice && <del className="pdp-old-price">Rs.{product.oldPrice}</del>}
            {product.discount && <span className="pdp-discount">{product.discount}</span>}
          </div>
          <p className="pdp-tax">({product.discount || "0% OFF"}) PRICE INCL. OF ALL TAXES</p>

          <div className="pdp-desc-box">
            <p>{product.description}</p>
          </div>

          <div className="pdp-option">
            <label>COLOR:</label>
            <div className="pdp-colors">
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  className={`pdp-color-dot ${selectedColor === idx ? "selected" : ""}`}
                  style={{ background: color }}
                  onClick={() => setSelectedColor(idx)}
                />
              ))}
            </div>
          </div>

          <div className="pdp-option">
            <label>SIZE:</label>
            <div className="pdp-sizes">
              <button className={`pdp-size-btn ${selectedSize === null ? "selected" : ""}`} onClick={() => setSelectedSize(null)}>SELECT</button>
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`pdp-size-btn ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-option">
            <label>QUANTITY:</label>
            <div className="pdp-quantity">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div className="pdp-actions">
            <button className="pdp-add-cart" onClick={handleAddToCart}>ADD TO CART</button>
            <button className="pdp-buy-now" onClick={handleBuyNow}>BUY NOW</button>
          </div>

          {sizeError && (
            <p className="pdp-size-error">Please select a size before adding to cart.</p>
          )}

          <button
            className={`pdp-wishlist-btn ${isInWishlist(product.id) ? "liked" : ""}`}
            onClick={() => toggleWishlist(product)}
          >
            {isInWishlist(product.id) ? "♥ WISHLISTED" : "♡ ADD TO WISHLIST"}
          </button>

          <div className="pdp-panels">
            {panels.map((panel) => (
              <div className="pdp-panel" key={panel.key}>
                <button
                  className="pdp-panel-header"
                  onClick={() => setOpenPanel(openPanel === panel.key ? null : panel.key)}
                >
                  <span>{panel.title}</span>
                  <span className="pdp-panel-icon">{openPanel === panel.key ? "−" : "+"}</span>
                </button>
                {openPanel === panel.key && (
                  <div className="pdp-panel-content">
                    <p>{panel.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pdp-section">
        <h2 className="pdp-section-title">Style It With</h2>
        <div className="pdp-style-grid">
          {styleWithItems.map((item) => (
            <div className="pdp-style-card" key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
              <div className="pdp-style-image">
                <img src={item.image} alt={item.name} />
                {item.discount && <span className="pdp-style-discount">{item.discount}</span>}
              </div>
              <div className="pdp-style-info">
                <span className="pdp-style-cat">{item.category} -</span>
                <h3>{item.name}</h3>
                <div className="pdp-style-price">
                  <strong>Rs.{item.price}</strong>
                  {item.oldPrice && <del>Rs.{item.oldPrice}</del>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pdp-section">
        <span className="pdp-section-label">COMPLETE THE LOOK</span>
        <h2 className="pdp-section-title">Related Styles</h2>
        <div className="pdp-related-grid">
          {related.map((item) => (
            <div className="pdp-related-card" key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
              <div className="pdp-related-image">
                <img src={item.image} alt={item.name} />
                {item.discount && <span className="pdp-related-discount">{item.discount}</span>}
              </div>
              <div className="pdp-related-info">
                <span className="pdp-related-cat">{item.category} -</span>
                <h3>{item.name}</h3>
                <div className="pdp-related-price">
                  <strong>Rs.{item.price}</strong>
                  {item.oldPrice && <del>Rs.{item.oldPrice}</del>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {recentlyViewed.length > 0 && (
        <div className="pdp-section">
          <h2 className="pdp-section-title">Recently Viewed</h2>
          <div className="pdp-recent-grid">
            {recentlyViewed.map((item) => (
              <div className="pdp-recent-card" key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
                <div className="pdp-recent-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="pdp-recent-info">
                  <span className="pdp-recent-cat">{item.category}</span>
                  <h3>{item.name}</h3>
                  <strong>Rs.{item.price}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductDetail;