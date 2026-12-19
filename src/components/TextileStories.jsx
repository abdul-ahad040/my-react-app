const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const fabrics =[
 {  name: "Lawn",
    description: "Breathable cotton fabric, perfect for everyday elegance",
    image: getImagePath("/products/fabric-karandi.jpg")
 },
 {
    name: "Silk",
    description: "Lightweight, fluid, and delicately sheer",
    image: getImagePath("/products/fabric-silk.jpg")
 },
 {
    name: "Chiffon",
    description: "Lustrous weaves for timeless occasion wear",
    image: getImagePath("/products/fabric-chiffon.jpg")
 },
  {
    name: "Cotton",
    description: "Soft, breathable staples for everyday comfort",
    image: getImagePath("/products/fabric-cotton.jpg"),
  },
  {
    name: "Karandi",
    description: "Textured cotton with subtle woven detail",
    image: getImagePath("/products/fabric-karandi.jpg"),
  },
];

import { useNavigate } from "react-router-dom";

function ShopByFabric(){
    const navigate = useNavigate();

    return(
        <section className="shop-fabric">
            <div className="fabric-heading">
                <span>TEXTILE STORIES</span>
                <h2>Shop by Fabric</h2>
            </div>
            <div className="fabric-grid">
                {fabrics.map((fabric, index) => (
                    <div className="fabric-card" key={index}>
                        <div className="fabric-card-image">
                            <img
                            src={fabric.image}
                            alt={fabric.name} />
                        </div>
                        <div className="fabric-card-info">
                                <h3>{fabric.name}</h3>
                                <p>{fabric.description}</p>
                                <a onClick={() => navigate("/explore", { state: { image: fabric.image } })} style={{ cursor: "pointer" }}>SHOP NOW<span>→</span></a>
                        </div>

                        </div>
                    
               ) )}
            </div>
        </section>

    );

}
export default ShopByFabric;