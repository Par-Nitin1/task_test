import { motion } from "framer-motion";
import styles from "./Industries.module.css";

const industries = [
  { name: "Healthcare & Hospitals", icon: "🏥" },
  { name: "Manufacturing & Fabrication", icon: "🏭" },
  { name: "Automotive Industry", icon: "🚗" },
  { name: "Electronics & Semiconductor", icon: "📱" },
  { name: "Food & Beverage", icon: "🍔" },
  { name: "Chemical Processing", icon: "🧪" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring", stiffness: 100 } 
  },
};

export default function Industries() {
  return (
    <section className={styles.industries}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Industries We Serve</h2>
          <p>Our industrial and medical gases power critical sectors across the economy.</p>
        </motion.div>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {industries.map((industry, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "#0070f3", 
                color: "#fff" 
              }}
            >
              <div className={styles.icon}>{industry.icon}</div>
              <h3>{industry.name}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
