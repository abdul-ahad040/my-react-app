const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const instagramImages = [
  getImagePath("/instagram-1.jpg"),
  getImagePath("/instagram-2.jpg"),
  getImagePath("/instagram-3.jpg"),
  getImagePath("/instagram-4.jpg"),
  getImagePath("/instagram-5.jpg"),
  getImagePath("/instagram-6.jpg"),
];

function InstagramGallery() {
  return (
    <section className="instagram-section">

      <div className="instagram-heading">
        <span>FOLLOW US</span>

        <h2>@qissa.wear</h2>

        <p>
          Style inspiration, behind-the-scenes, and customer
          features on Instagram.
        </p>
      </div>

      <div className="instagram-gallery">

        {instagramImages.map((image, index) => (
          <a
            href="https://www.instagram.com"
            className="instagram-item"
            key={index}
          >
            <img src={image} alt={`Qissa Wear Instagram ${index + 1}`} />

            <div className="instagram-overlay">
              <span><svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
</svg>
</span>
            </div>
          </a>
        ))}

      </div>

    </section>
  );
}

export default InstagramGallery;
