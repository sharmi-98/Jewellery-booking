import { useState } from "react";
import products from "../../data/products";
import styles from "./Products.module.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import { FaArrowRight } from "react-icons/fa6";

const Products = () => {
  const [visibleCount, setVisibleCount] = useState(8);
  const handleViewMore = () => {
    setVisibleCount(products.length);
  };
  return (
    <>
      <h1 className={styles.h1}>Featured Products</h1>
      <p className={styles.p}>
        Handpicked designs crafted for elegance and everyday luxury
      </p>
      <section className={styles.products}>
        {products.slice(0, visibleCount).map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </section>
      {visibleCount < products.length && (
        <div className={styles.viewMore}>
          <button className={styles.morebtn} onClick={handleViewMore}>
            View More <FaArrowRight />
          </button>
        </div>
      )}
    </>
  );
};

export default Products;
