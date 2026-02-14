import styles from "./Contact.module.css";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className={styles.contactPage}>
      <div className={styles.contactCard}>
        <div className={styles.profile}>
          <img src="/profile.jpg" alt="Sharmila" />
          <h3>SHARMILA</h3>
          <p>Founder & Creative Director</p>
        </div>
        <h2 className={styles.contacttitle}>
          Get in <span>Touch</span>
        </h2>
        <p className={styles.contactpara}>
          Have a question, a custom request, or just want to say hello?
          <br />
          We're always happy to connect with you.
        </p>
        <div className={styles.contactGrid}>
          <div className={styles.contactBox}>
            <FaMapMarkerAlt className={styles.icon} />
            <p>Coimbatore, India</p>
          </div>
          <div className={styles.contactBox}>
            <FaEnvelope className={styles.icon} />
            <p>sharmiladesign@sharmistore.com</p>
          </div>
          <div className={styles.contactBox}>
            <FaPhoneAlt className={styles.icon} />
            <p>+91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
