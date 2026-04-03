import { motion } from "framer-motion";
import styles from "./ProductSection.module.css";

const products = [
  { id: 1, name: "Industrial Oxygen Gas", image: "/oxygen-gas.jpg" },
  { id: 2, name: "Carbon Dioxide Gas", image: "/co2-gas.jpg" },
  { id: 3, name: "Argon Co2 Gas Mixture", image: "/argon-co2.jpg" },
  { id: 4, name: "Hydrogen Gas", image: "/hydrogen-gas.jpg" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

export default function ProductSection() {
  return (
    <section className={styles.product}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Our Products</h2>
          <p>We provide a wide range of industrial and medical gases.</p>
        </motion.div>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {products.map((product) => (
            <motion.div 
              key={product.id} 
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className={styles.image}>
                <img src={product.image} alt={product.name} />
              </div>
              <div className={styles.content}>
                <h3>{product.name}</h3>
                <motion.button 
                  className={styles.viewBtn}
                  whileHover={{ backgroundColor: "#0070f3", color: "#fff" }}
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <motion.div 
          className={styles.footer}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className={styles.allProductsBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
