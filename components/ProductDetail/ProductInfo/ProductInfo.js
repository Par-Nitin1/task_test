import styles from "./ProductInfo.module.css";

export default function ProductInfo({ product }) {
  if (!product) return null;

  return (
    <section className={styles.productInfo}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.image}>
            <img src={product.image} alt={product.name} />
          </div>
          <div className={styles.content}>
            <span className={styles.category}>{product.category}</span>
            <h1>{product.name}</h1>
            <p className={styles.description}>
              Endeavour Enterprise is a leading provider of high-quality {product.name}. 
              Our products are widely used in various industrial and medical applications 
              due to their purity and reliable performance.
            </p>
            <div className={styles.features}>
              <h3>Key Features:</h3>
              <ul>
                <li>High purity gas</li>
                <li>Durable and tested cylinders</li>
                <li>Affordable rates</li>
                <li>Available in various capacities</li>
                <li>Compliance with safety standards</li>
              </ul>
            </div>
            <div className={styles.cta}>
              <button className={styles.inquiryBtn}>Inquire Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
