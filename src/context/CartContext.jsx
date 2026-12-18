import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const CartContext = createContext(null);

const CART_KEY = "qissa_cart";
const WISHLIST_KEY = "qissa_wishlist";

function loadFromStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadFromStorage(CART_KEY));
  const [wishlist, setWishlist] = useState(() => loadFromStorage(WISHLIST_KEY));
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const getCartKey = (item) => `${item.id}_${item.size || "default"}_${item.colorIndex ?? 0}`;

  const addToCart = useCallback((product, quantity = 1, size = null, colorIndex = 0) => {
    const itemKey = getCartKey({ id: product.id, size, colorIndex });
    setCart((prev) => {
      const existing = prev.find((it) => it.cartKey === itemKey);
      if (existing) {
        return prev.map((it) =>
          it.cartKey === itemKey
            ? { ...it, quantity: it.quantity + quantity }
            : it
        );
      }
      return [
        ...prev,
        {
          cartKey: itemKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          size,
          colorIndex,
          color: product.colors?.[colorIndex] || null,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((cartKey) => {
    setCart((prev) => prev.filter((it) => it.cartKey !== cartKey));
  }, []);

  const changeQuantity = useCallback((cartKey, amount) => {
    setCart((prev) =>
      prev
        .map((it) =>
          it.cartKey === cartKey
            ? { ...it, quantity: it.quantity + amount }
            : it
        )
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const toggleWishlist = useCallback((product) => {
    const id = typeof product === "object" ? product.id : product;
    setWishlist((prev) => {
      const exists = prev.find((it) => it.id === id);
      if (exists) {
        return prev.filter((it) => it.id !== id);
      }
      const item = typeof product === "object"
        ? { id: product.id, name: product.name, price: product.price, image: product.image, category: product.category }
        : { id };
      return [...prev, item];
    });
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setWishlist((prev) => prev.filter((it) => it.id !== id));
  }, []);

  const moveToCart = useCallback((product) => {
    addToCart(product, 1, null, 0);
    removeFromWishlist(product.id);
  }, [addToCart, removeFromWishlist]);

  const isInWishlist = useCallback((id) => {
    return wishlist.some((it) => it.id === id);
  }, [wishlist]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(String(item.price).replace(/,/g, "")) * item.quantity, 0),
    [cart]
  );

  const value = {
    cart,
    wishlist,
    isCartOpen,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    changeQuantity,
    toggleWishlist,
    removeFromWishlist,
    moveToCart,
    isInWishlist,
    clearCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}