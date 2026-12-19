const getImagePath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
import './OurStory.css';

function OurStory() {
  return (
    <section className="our-story">

      <div className="story-image">
        <img
          src={getImagePath("/our-story.jpg")}
          alt="Qissa Pakistani Fashion Collection"
        />
      </div>

      <div className="story-content">

        <span className="story-label">
          OUR STORY
        </span>

        <h2>
          Born from a Love for Pakistani Textiles
        </h2>

        <p>
          Qissa began with a simple belief: the fabrics
          we wear carry stories worth telling. From the
          lush cotton fields of Punjab to the intricate
          embroidery workshops of Karachi, we travel
          the country to bring you pieces that honour
          Pakistan’s rich textile heritage.
        </p>

        <p>
          Every collection is curated with intention —
          fewer styles, better quality, stronger character.
          We work directly with mills and artisans who
          share our obsession with hand feel, drape,
          and enduring craftsmanship.
        </p>

        <p>
          What emerged is a brand that sits at the
          intersection of tradition and modernity.
          Qissa is for the woman who values substance
          over surplus, and believes her wardrobe should
          tell a story as unique as her own.
        </p>

      </div>

    </section>
  );
}

export default OurStory;
