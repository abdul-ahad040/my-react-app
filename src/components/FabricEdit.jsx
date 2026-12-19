
import { useNavigate } from "react-router-dom";
const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
function FabricEdit() {
  const navigate = useNavigate();

  return (
    <section className="fabric-edit">

      {/* Background Image */}
      <img
        src={getImagePath("/fabric-edit.jpg")}
        alt="Qissa Wear Fabric Collection"
        className="fabric-background"
      />

      {/* Dark Overlay */}
      <div className="fabric-overlay"></div>

      {/* Content Card */}
      <div className="fabric-content">

        <span className="fabric-label">
          THE FABRIC EDIT
        </span>

        <h2>
          Where Tradition Meets
          <br />
          Modern Silhouettes
        </h2>

        <p>
          Every piece in our collection is selected for its
          hand feel, drape, and endurance through seasons.
          From the lush lawns of Punjab to the fine chiffon
          of Karachi — we bring Pakistan’s finest textiles
          to your wardrobe.
        </p>

        <button className="fabric-button" onClick={() => navigate("/explore", { state: { image: "/fabric-edit.jpg" } })}>
          EXPLORE THE COLLECTION <span>→</span>
        </button>

      </div>

    </section>
  );
}

export default FabricEdit;
