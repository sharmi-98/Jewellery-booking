import { useNavigate } from "react-router-dom";
import styles from "./Account.module.css";
import { FaUser, FaUserPlus } from "react-icons/fa6";

const Account = () => {
  const navigate = useNavigate();
  return (
    <section className={styles.accountcard}>
      <div className={styles.card}>
        <h2>
          Login <span>Account</span>
        </h2>
        <p className={styles.desc}>
          Access your orders, manage your profile, and enjoy a personalized
          shopping experience — all in one place.
        </p>
        <section className={styles.button}>
          <button
            className={styles.loginBtn}
            onClick={() => navigate("/login")}>
            <FaUser /> Login
          </button>
          <button className={styles.createBtn}
          onClick={() => navigate("/signup")}>
            <FaUserPlus /> Create Account
          </button>
        </section>
      </div>
    </section>
  );
};

export default Account;
