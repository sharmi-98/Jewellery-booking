import styles from "./Lookbook.module.css";

const Lookbook = () => {
  return (
    <section className={styles.lookbook}>
      <div className={styles.lookbookHeader}>
        <h2>The Sharmi Lookbook</h2>
        <p>
          A curated edit of timeless jewelry styled for everyday elegance
          and unforgettable moments.
        </p>
      </div>
      <div className={styles.lookbookGrid}>
        <div className={styles.lookbookCard}>
          <img
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0" alt="Everyday Grace"/>
          <div className={styles.overlay}>
            <span>Everyday Grace</span>
          </div>
        </div>
        <div className={styles.lookbookCard}>
          <img src="https://cdn.eternz.com/thumbnails/products/806528229_ae69bd38_thumbnail_1024.jpg" alt="Minimal Luxury"/>
          <div className={styles.overlay}>
            <span>Minimal Luxury</span>
          </div>
        </div>
        <div className={styles.lookbookCard}>
          <img src="https://tyaani.com/cdn/shop/files/TN00899MODEL.jpg?v=1745924842&width=1100" alt="Statement Evenings"/>
          <div className={styles.overlay}>
            <span>Statement Evenings</span>
          </div>
        </div>
        <div className={styles.lookbookCard}>
          <img src="https://img.tatacliq.com/images/i13/437Wx649H/MP000000019009795_437Wx649H_202308312359211.jpeg" alt="Modern Muse"/>
          <div className={styles.overlay}>
            <span>Modern Muse</span>
          </div>
        </div>
      </div>
      <a href="/lookbook" className={styles.lookbookBtn}>
        Explore Full Lookbook
      </a>
    </section>
  );
};

export default Lookbook;
