import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "./cartDrawer.css";

function CartDrawer() {
  const navigate = useNavigate();
  const { cart, closeCart, removeFromCart, changeQuantity, cartSubtotal, cartCount } = useCart();

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  const handleContinueShopping = () => {
    closeCart();
    navigate("/explore");
  };

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>

        <div className="cart-header">
          <h2>YOUR BAG ({cartCount})</h2>
          <button onClick={closeCart} aria-label="Close cart">✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your bag is currently empty.</p>
            <button className="cart-continue-btn" onClick={handleContinueShopping}>
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.cartKey}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">Rs. {item.price}</p>

                    <div className="cart-item-variants">
                      {item.size && <span className="cart-variant">Size: {item.size}</span>}
                      {item.color && (
                        <span className="cart-variant">
                          Color:
                          <span
                            className="cart-color-swatch"
                            style={{ background: item.color }}
                          />
                        </span>
                      )}
                    </div>

                    <div className="cart-item-bottom">
                      <div className="cart-quantity">
                        <button onClick={() => changeQuantity(item.cartKey, -1)} aria-label="Decrease quantity">−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item.cartKey, 1)} aria-label="Increase quantity">+</button>
                      </div>

                      <button className="cart-remove" onClick={() => removeFromCart(item.cartKey)}>
                        REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-subtotal-row">
                <span>Subtotal</span>
                <strong>Rs. {cartSubtotal.toLocaleString("en-PK")}</strong>
              </div>
              <p className="cart-shipping-note">Shipping calculated at checkout</p>

              <button className="cart-checkout-btn" onClick={handleCheckout}>
                CHECKOUT
              </button>
              <button className="cart-continue-btn" onClick={handleContinueShopping}>
                CONTINUE SHOPPING
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default CartDrawer;
