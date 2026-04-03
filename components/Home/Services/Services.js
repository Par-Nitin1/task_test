import { motion } from "framer-motion";
import styles from "./Services.module.css";

const services = [
  {
    title: "Gas Refilling",
    description: "Efficient refilling of industrial and medical gas cylinders with high-purity gases including Oxygen, Nitrogen, and CO2.",
    icon: "🔄"
  },
  {
    title: "Cylinder Maintenance",
    description: "Comprehensive testing and maintenance services for gas cylinders to ensure they meet safety and pressure standards.",
    icon: "🔧"
  },
  {
    title: "Bulk Gas Supply",
    description: "Reliable bulk delivery of liquid and compressed gases for large-scale industrial applications and hospitals.",
    icon: "📦"
  },
  {
    title: "Gas Distribution",
    description: "A robust logistics network providing timely distribution of gas cylinders to retailers and industrial units.",
    icon: "🚛"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.5 } 
  },
};

export default function Services() {
  return (
    <section className={styles.services}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Our Specialized Services</h2>
          <p>We provide a range of value-added services beyond just supplying gases.</p>
        </motion.div>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)" }}
            >
              <motion.div 
                className={styles.icon}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                {service.icon}
              </motion.div>
              <div className={styles.content}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
