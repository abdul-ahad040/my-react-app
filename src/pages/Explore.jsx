
import { useState, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { products as allProducts } from "../data/products";
import { useCart } from "../context/CartContext.jsx";
import "./explore.css";

const fabricOptions = ["ALL", "LAWN", "CHIFFON", "SILK", "KARANDI"];
const pieceOptions = ["ALL", "1 PC", "2 PCS", "3 PCS"];
const stitchedOptions = ["ALL", "STITCHED", "UNSTITCHED"];

function Explore() {
  const navigate = useNavigate();
  const location = useLocation();
  const heroImage = location.state?.image || null;
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const [fabric, setFabric] = useState("ALL");
  const [pieces, setPieces] = useState("ALL");
  const [stitched, setStitched] = useState("ALL");
  const [sort, setSort] = useState("Featured");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = allProducts.filter((p) => {
      const searchText = search.toLowerCase().trim();

      const colorMatch = p.colors?.some((c) =>
        c.toLowerCase().includes(searchText)
      );

      const matchesSearch =
        !searchText ||
        p.name?.toLowerCase().includes(searchText) ||
        p.category?.toLowerCase().includes(searchText) ||
        p.fabric?.toLowerCase().includes(searchText) ||
        p.brand?.toLowerCase().includes(searchText) ||
        colorMatch;

      if (!matchesSearch) return false;
      if (fabric !== "ALL" && p.fabric !== fabric) return false;
      if (pieces !== "ALL" && p.pieces !== pieces) return false;
      if (stitched !== "ALL" && p.stitched !== stitched) return false;

      return true;
    });

    if (sort === "Price: Low to High") {
      result = [...result].sort(
        (a, b) =>
          parseFloat(String(a.price).replace(/,/g, "")) -
          parseFloat(String(b.price).replace(/,/g, ""))
      );
    } else if (sort === "Price: High to Low") {
      result = [...result].sort(
        (a, b) =>
          parseFloat(String(b.price).replace(/,/g, "")) -
          parseFloat(String(a.price).replace(/,/g, ""))
      );
    }

    return result;
  }, [fabric, pieces, stitched, sort, search]);

  const clearFilters = () => {
    setFabric("ALL");
    setPieces("ALL");
    setStitched("ALL");
    setSearch("");
  };

  return (
    <section className="explore-page">
      <div className="explore-topbar">

        {/* SEARCH */}
        <div className="explore-search">
          <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            type="text"
            placeholder="Search lawn, chiffon, color, or style"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="explore-count-btn">
          {filtered.length} PRODUCTS
        </button>

        <select
          className="explore-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      <div className="explore-body">
        <aside className="explore-sidebar">

          {/* FABRIC FILTER */}
          <div className="filter-group">
            <h4>FABRIC</h4>
            <div className="filter-tags">
              {fabricOptions.map((opt) => (
                <button
                  key={opt}
                  className={`filter-tag ${fabric === opt ? "active" : ""}`}
                  onClick={() => setFabric(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* PIECE FILTER */}
          <div className="filter-group">
            <h4>PIECE COUNT</h4>
            <div className="filter-tags">
              {pieceOptions.map((opt) => (
                <button
                  key={opt}
                  className={`filter-tag ${pieces === opt ? "active" : ""}`}
                  onClick={() => setPieces(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* STITCHED FILTER */}
          <div className="filter-group">
            <h4>STITCHED TYPE</h4>
            <div className="filter-tags">
              {stitchedOptions.map((opt) => (
                <button
                  key={opt}
                  className={`filter-tag ${stitched === opt ? "active" : ""}`}
                  onClick={() => setStitched(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="explore-why">
            <h4>WHY THIS IS BETTER</h4>
            <p>
              Less clutter, stronger hierarchy, faster selection,
              and a more premium visual language for Pakistani fashion shoppers.
            </p>
          </div>

          <Link to="/" className="explore-return-home">
            RETURN HOME →
          </Link>

          <button
            className="explore-clear-filters"
            onClick={clearFilters}
          >
            CLEAR FILTERS
          </button>
        </aside>

        <div className="explore-main">
          <div className="explore-results-header">
            <h2>BROWSE RESULTS</h2>
            <span>{filtered.length} selected styles</span>
          </div>

          {heroImage && (
            <div className="explore-hero-banner">
              <img src={heroImage} alt="Explore collection" />
            </div>
          )}

          {/* PRODUCTS */}
          <div className="explore-grid">
            {filtered.map((product) => (
              <div
                className="explore-card"
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="explore-card-image">
                  <img src={product.image} alt={product.name} />

                  <span className="explore-discount">
                    {product.discount}
                  </span>

                  <button
                    className={`explore-wishlist ${
                      isInWishlist(product.id) ? "liked" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product);
                    }}
                  >
                    {isInWishlist(product.id) ? "♥" : "♡"}
                  </button>

                  <button
                    className="explore-quick-add"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    QUICK ADD
                  </button>
                </div>

                <div className="explore-card-info">
                  <span className="explore-category">
                    {product.category} •
                  </span>

                  <h3>{product.name}</h3>

                  <div className="explore-price">
                    <strong>Rs.{product.price}</strong>
                    <del>Rs.{product.oldPrice}</del>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* NO RESULTS */}
          {filtered.length === 0 && (
            <div className="explore-no-results">
              <p>No products match your search or filters.</p>
              <button onClick={clearFilters}>
                CLEAR FILTERS
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Explore;
