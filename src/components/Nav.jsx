import { Link } from 'react-router-dom';
const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-links">

        {/* WOMEN MEGA MENU */}
        <li className="mega-dropdown">
          <Link to="/explore">WOMEN <span>⌄</span></Link>

          <div className="mega-menu">

            {/* First Column */}
            <div className="mega-column">
              <h4>CATEGORIES</h4>
             <Link to="/explore">New Arrivals</Link>
<Link to="/explore">Unstitched</Link>
<Link to="/explore">Ready to Wear</Link>
<Link to="/explore">Formal</Link>
<Link to="/explore">Festive</Link>
<Link to="/explore">Bottoms</Link>
<Link to="/explore">Shawls</Link>
<Link to="/explore">Accessories</Link>
            </div>

            {/* Second Column */}
            <div className="mega-column">
              <h4>COLLECTIONS</h4>
             <Link to="/explore">Summer Collection</Link>
<Link to="/explore">Winter Collection</Link>
<Link to="/explore">Eid Collection</Link>
<Link to="/explore">Wedding Collection</Link>
<Link to="/explore">Best Sellers</Link>
<Link to="/explore">Trending</Link>
            </div>

            {/* Third Column */}
            <div className="mega-feature">
              <img
                src={getImagePath("/new-season.jpg")}
                alt="New Season Collection"
              />

              <h3>New Season Edit</h3>

              <p>
                Explore our latest arrivals with premium
                fabric finishes.
              </p>

              <Link to="/explore">SHOP NOW →</Link>
            </div>

          </div>
        </li>

 <li className="mega-dropdown">
          <Link to="/explore">COLLECTIONS <span>⌄</span></Link>

          <div className="mega-menu">

            {/* First Column */}
            <div className="mega-column">
              <h4>Seasonal</h4>
             
              <Link to="/explore">Winter Collection</Link>
<Link to="/explore">Summer Collection</Link>
<Link to="/explore">Eid Collection</Link>
<Link to="/explore">Wedding Collection</Link>
            
            </div>

            {/* Second Column */}
            <div className="mega-column">
              <h4>Featured</h4>
              
              

<Link to="/explore">NEW ARRIVALS</Link>
<Link to="/explore">Best Sellers</Link>
<Link to="/explore">Trending</Link>
            </div>

            {/* Third Column */}
            <div className="mega-feature">
              <img
                src={getImagePath("/new-season.jpg")}
                alt="New Season Collection"
              />

              <h3>New Season Edit</h3>

              <p>
                Explore our latest arrivals with premium
                fabric finishes.
              </p>

              <Link to="/explore">SHOP NOW →</Link>
            </div>

          </div>
        </li>
         <li className="mega-dropdown">
            <Link to="/explore">FABRICS <span>⌄</span></Link>
           <div className="mega-menu">

           <div className="mega-column">
              <h4>BY FABRIC</h4>
              <Link to="/explore">Lawn</Link>
<Link to="/explore">Silk</Link>
<Link to="/explore">Khaddar</Link>
<Link to="/explore">Karandi</Link>
<Link to="/explore">Cotton</Link>
<Link to="/explore">Chiffon</Link>
            </div>
            <div className="mega-feature">
              <img
                src={getImagePath("/new-season.jpg")}
                alt="New Season Collection"
              />

              <h3>New Season Edit</h3>

              <p>
                Explore our latest arrivals with premium
                fabric finishes.
              </p>

              
              <Link to="/explore">SHOP NOW →</Link>
            </div>
            </div>
         </li>

        <li className="sale"><Link to="/explore">SALE</Link></li>
        <li> <Link to="/about">ABOUT</Link></li>
        <li> <Link to="/contact">CONTACT</Link></li>

      </ul>
    </nav>
  );
}

export default Navbar;
