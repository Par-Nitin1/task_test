import { motion } from "framer-motion";
import styles from "./AboutSection.module.css";

export default function AboutSection() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <motion.div 
          className={styles.image}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img src="/about-gas-company.jpg" alt="About Endeavour Enterprise" />
        </motion.div>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2>About Us</h2>
          <p>Endeavour Enterprise was established in the year 2016. We are the leading Wholesaler, Trader and Supplier of Nitrogen Gas Cylinder, Carbon Dioxide Gas, Hydrogen Gas, Helium Gas Cylinder, Liquid UHP Oxygen Gas Cylinder, Industrial Oxygen Gas, Argon Gas, R134A Refrigerant Gas, Zero Air Cylinders.</p>
          <p>These products are widely demanded by the valuable clientele. These are available at very affordable rates. Our commitment to quality and customer satisfaction is our top priority.</p>
          <motion.button 
            className={styles.readMoreBtn}
            whileHover={{ scale: 1.05, backgroundColor: "#0070f3", color: "#fff" }}
            whileTap={{ scale: 0.95 }}
          >
            Read More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
