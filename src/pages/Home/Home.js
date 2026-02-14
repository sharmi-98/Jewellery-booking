import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";

const Main = () => {
  const navigate = useNavigate();
  return (
    <>
      <section className={styles.main}>
        <div className={styles.content}>
          <span className={styles.badge}>New Collection 2026</span>
          <h1>
            Elevate Your <br /> Everyday Elegance
          </h1>
          <p>
            Discover timeless jewelry crafted to complement your style.
            Minimal designs, premium finish, and elegance that lasts forever.
          </p>
          <div className={styles.buttons}>
            <button className={styles.shopbtn} onClick={() => navigate("/products")}>
            Shop Collection
            </button>
            <button className={styles.viewbtn} onClick={()=>navigate("/lookbook")}>View Lookbook</button>
          </div>
        </div>
        <div className={styles.image}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ne7a7RvoYRIU0AjII5XKHZAkDJ-9yiFR0g&s"
            alt="Jewelry"
          />
        </div>
      </section>
    </>
  );
};

export default Main;
