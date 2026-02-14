import styles from "./Navbar.module.css";
import { FaBagShopping } from "react-icons/fa6";
import { FaUserCircle, FaChevronDown } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { auth } from "../../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useState, useEffect } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setShowMenu(false);
    navigate("/");
  };

  const handleNavClick = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <div className={styles.logo} onClick={() => handleNavClick("home")}>
          <span>SHARMI</span> STORE
        </div>

        <ul className={styles.menu}>
          <li onClick={() => handleNavClick("home")}>Home</li>
          <li onClick={() => handleNavClick("products")}>Products</li>
          <li onClick={() => handleNavClick("about")}>About</li>
          <li onClick={() => handleNavClick("contact")}>Contact</li>
          <li className={styles.account}>
            {user ? (
              <div
                className={styles.userBox}
                onClick={() => setShowMenu(!showMenu)}
              >
                <FaUserCircle size={22} />
                <FaChevronDown size={12} />

                {showMenu && (
                  <div className={styles.dropdown}>
                    <p>{user.email}</p>
                    <button onClick={logout}>Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <span onClick={() => navigate("/login")}>Login</span>
            )}
          </li>
          <li className={styles.icon} onClick={() => navigate("/cart")}>
            <FaBagShopping />
            {cartItems.length > 0 && <span>{cartItems.length}</span>}
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
