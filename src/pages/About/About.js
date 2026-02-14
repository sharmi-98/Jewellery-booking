import styles from "./About.module.css";
import { FaCrown, FaGem, FaHeart } from "react-icons/fa";

const About = () => {
  return (
    <div className={styles.about}>
      <div className={styles.aboutCard}>
        <h2 className={styles.title}>
          About <span>Sharmi Store</span>
        </h2>
        <div className={styles.aimage}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM7Ub4Wzq3OGEG2w-bwAUtS-Rn2zbxDotSzw&s" alt="About Sharmi Store" />
        </div>
        <p className={styles.tag}>
          Where simplicity meets elegance.
        </p>
        <p className={styles.para}>
          Sharmi Store creates modern jewelry designed for everyday confidence.
          Each piece blends minimal design with refined beauty, making elegance
          effortless and timeless.
        </p>
        <div className={styles.features}>
          <span> <FaCrown /> Premium Craft</span>
          <span> <FaGem /> Timeless Design</span>
          <span> <FaHeart /> Everyday Luxury</span>
        </div>
      </div>
    </div>
  );
};

export default About;
