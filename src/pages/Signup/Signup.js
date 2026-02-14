import { useState } from "react";
import styles from "./Signup.module.css";
import { auth } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account Created Successfully");
      navigate("/login")

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className={styles.signup}>
      <div className={styles.card}>
        <h2>Create Your <span>Account</span></h2>

        <p className={styles.desc}>
          Join Sharmi Store and unlock exclusive styles, faster checkout,
          and special member-only offers.
        </p>

        <form className={styles.form} onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" className={styles.signupBtn}>
            Create Account
          </button>
        </form>

        <p className={styles.loginText}>
          Already have an account? <span onClick={() => navigate("/login")}>Login here</span>
        </p>
      </div>
    </section>
  );
};

export default Signup;
