import styles from "./ProductCard.module.css";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cart/cartActions";
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className={styles.price}><FaIndianRupeeSign className={styles.rupees}/>{product.price}</p>
      <button className={styles.button} onClick={() => dispatch(addToCart(product))}>
      Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
