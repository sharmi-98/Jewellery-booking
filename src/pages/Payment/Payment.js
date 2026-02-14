import { useLocation, useNavigate } from "react-router-dom";
import styles from "./Payment.module.css";
import { db, auth } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  if (!state) {
    return (
      <h2 style={{ textAlign: "center" }}>
        No payment data
      </h2>
    );
  }
  const { name, price, quantity, image } = state;
  const priceNum = Number(price);
  const qtyNum = Number(quantity);
  const total = priceNum * qtyNum;
  const handlePayment = async () => {
    try {
      await addDoc(collection(db,"orders"), {
        userEmail: auth.currentUser?.email,
        productName: name,
        price: priceNum,
        quantity: qtyNum,
        totalAmount: total,
        image: image,
        status: "Paid",
        createdAt: new Date()
      });
      alert("🎉Payment successful");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Error saving order");
    }
  };
  return (
    <section className={styles.payment}>
      <div className={styles.card}>
        <h2>Payment Details</h2>
        <img src={image} alt={name} />
        <p><strong>Product:</strong> {name}</p>
        <p><strong>Price:</strong> ₹{priceNum}</p>
        <p><strong>Quantity:</strong> {qtyNum}</p>
        <p className={styles.total}>
          <strong>Total:</strong> ₹{total}
        </p>
        <button className={styles.payBtn} onClick={handlePayment}>
          Pay ₹{total}
        </button>
        <button
          className={styles.back}
          onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    </section>
  );
};

export default Payment;
