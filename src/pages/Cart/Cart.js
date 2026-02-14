import { useSelector, useDispatch } from "react-redux";
import styles from "./Cart.module.css";
import { FaShoppingCart } from "react-icons/fa";
import { increaseQuantity, decreaseQuantity, } from "../../redux/cart/cartActions";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  if (cartItems.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Your cart is empty <FaShoppingCart />
      </h2>
    );
  }
  return (
    <>
      <h2 className={styles.title}>Product Cart</h2>
      <div className={styles.cart}>
        {cartItems.map((item) => (
          <div key={item.id} className={styles.card}>
            <img src={item.image} alt={item.name} />
            <div className={styles.details}>
              <h3>{item.name}</h3>
              <p className={styles.price}>₹{item.price}</p>
              <p className={styles.quantity}>
                Quantity: {item.quantity}
              </p>
              <div className={styles.buttons}>
                <button onClick={() => dispatch(decreaseQuantity(item.id))} className={styles.qtyBtn}>
                  −
                </button>
                <button onClick={() => dispatch(increaseQuantity(item.id))} className={styles.qtyBtn}>
                  +
                </button>
              </div>
              <button
                className={styles.button}
                onClick={() =>
                  navigate("/payment", {
                    state: {
                      name: item.name,
                      price: Number(item.price),
                      quantity: item.quantity,
                      image: item.image,
                    },
                  })
                }>
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Cart;
