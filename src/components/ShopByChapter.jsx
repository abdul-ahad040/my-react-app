
import { useNavigate } from "react-router-dom";
const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const chapters = [
  {
    title: "New Arrivals",
    description: "Fresh drops from our latest production",
    image: getImagePath("/chapter-new-arrivals.jpg"),
    className: "chapter-large"
  },
  {
    title: "Unstitched",
    description: "Fabric-first sets with premium finishing",
    image: getImagePath("/chapter-unstitched.jpg"),
    className: ""
  },
  {
    title: "Ready to Wear",
    description: "Effortless pret outfits for everyday",
    image: getImagePath("/chapter-ready-to-wear.jpg"),
    className: ""
  },
  {
    title: "Formal",
    description: "Embellished edits for occasions",
    image: getImagePath("/chapter-formal.jpg"),
    className: ""
  }
];

function ShopByChapter() {
  const navigate = useNavigate();

  return (
    <section className="shop-chapter">

      <div className="chapter-heading">
        <span>CURATED EDIT</span>
        <h2>Shop by Chapter</h2>
      </div>

      <div className="chapter-grid">

        {chapters.map((chapter, index) => (
          <div
            className={`chapter-card ${chapter.className}`}
            key={index}
            style={{
              backgroundImage: `url(${chapter.image})`
            }}
          >

            <div className="chapter-overlay"></div>

            <div className="chapter-content">
              <h3>{chapter.title}</h3>

              <p>{chapter.description}</p>

              <a onClick={() => navigate("/explore", { state: { image: chapter.image } })} style={{ cursor: "pointer" }}>
                EXPLORE →
              </a>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default ShopByChapter;
