import { motion } from "framer-motion";
import styles from "./WhyChooseUs.module.css";

const reasons = [
  {
    title: "Quality Assurance",
    description: "Our gases are sourced from authentic vendors and undergo rigorous quality checks to ensure maximum purity and safety.",
    icon: "🛡️"
  },
  {
    title: "Affordable Rates",
    description: "We provide high-quality industrial and medical gases at the most competitive and affordable rates in the market.",
    icon: "💰"
  },
  {
    title: "Timely Delivery",
    description: "With an efficient supply network, we ensure that your gas requirements are met on time, every time.",
    icon: "🚚"
  },
  {
    title: "Expert Team",
    description: "Our team consists of highly skilled professionals dedicated to meeting international quality standards in processing and packaging.",
    icon: "👥"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function WhyChooseUs() {
  return (
    <section className={styles.whyChooseUs}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Why Choose Endeavour Enterprise?</h2>
          <p>We are the preferred choice for industrial and medical gas supplies in Valsad and across India.</p>
        </motion.div>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {reasons.map((reason, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              variants={cardVariants}
              whileHover={{ scale: 1.05, borderColor: "#0070f3" }}
            >
              <div className={styles.icon}>{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
