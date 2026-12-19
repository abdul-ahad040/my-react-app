import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Header() {
  const navigate = useNavigate();
  const { cartCount, wishlist, openCart } = useCart();

  return (
    <header className="header">
      <div className="header-search" onClick={() => navigate("/explore")} style={{ cursor: "pointer" }}>
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <span>SEARCH</span>
      </div>

      <div className="header-logo">
        <h1>QISSA</h1>
        <p>WEAR</p>
      </div>

      <div className="header-icons">
        <span className="header-icon-btn" title="Account">♙</span>
        <button
          className="header-icon-btn"
          title="Wishlist"
          onClick={() => navigate("/wishlist")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "30px", color: "#403630", position: "relative" }}
        >
          ♡
          {wishlist.length > 0 && (
            <span className="cart-count" style={{ top: "-9px", right: "-10px" }}>{wishlist.length}</span>
          )}
        </button>

        <button className="header-cart" onClick={openCart}>
          ▢
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;
