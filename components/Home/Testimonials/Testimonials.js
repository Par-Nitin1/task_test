import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Sanjeev Mhatre",
    position: "Executive | Thyrocare",
    feedback: "We are in business with Endeavour Enterprise for several years and we found the services very satisfactory. Support of the team is very good.",
    icon: "👤"
  },
  {
    name: "Amit Halde",
    position: "Purchase Executive - Emerson",
    feedback: "Being our existing supplier for Argon Dura Cylinder, we would like to appreciate the kind of services provided by you. Timely supplies always.",
    icon: "👤"
  },
  {
    name: "Dr. Rajesh Shah",
    position: "Director - City Hospital",
    feedback: "Reliable and high-quality medical oxygen supplies. Their commitment to safety and timely delivery during critical requirements has been outstanding.",
    icon: "👤"
  },
  {
    name: "Vikram Rathore",
    position: "Plant Manager - Steel Fab",
    feedback: "The purity of their Nitrogen and Argon gases is exceptional. It has significantly improved our welding and fabrication quality. Highly recommended.",
    icon: "👤"
  },
  {
    name: "Priya Sharma",
    position: "Operations Manager - ChemTech",
    feedback: "Endeavour Enterprise is our go-to for all specialty gas needs. Their team is knowledgeable and their customer service is top-notch.",
    icon: "👤"
  },
  {
    name: "Anil Kulkarni",
    position: "MD - Kulkarni Electronics",
    feedback: "Zero Air and UHP gases supplied by them are consistently pure. Essential for our precision manufacturing processes. Great partner!",
    icon: "👤"
  },
  {
    name: "Meera Patel",
    position: "Purchase Head - Foodies Inc.",
    feedback: "Their CO2 gas supply is very reliable for our beverage carbonation needs. Competitive pricing and always on time.",
    icon: "👤"
  },
  {
    name: "Rajiv Malhotra",
    position: "Workshop Owner",
    feedback: "Excellent service for refilling gas cylinders. The staff is professional and the turnaround time is very quick. Best in Valsad.",
    icon: "👤"
  },
  {
    name: "Suresh Gupta",
    position: "Proprietor - Gupta Metals",
    feedback: "We have been using their Dissolved Acetylene for years. The quality is consistent and the pricing is very reasonable.",
    icon: "👤"
  },
  {
    name: "Neha Joshi",
    position: "Lab Technician - Alpha Diagnostics",
    feedback: "We rely on their Calibration gases for our diagnostic equipment. The accuracy and purity are always as per standards.",
    icon: "👤"
  },
  {
    name: "Karan Singh",
    position: "Maintenance Head - Grand Mall",
    feedback: "Timely delivery of R134A refrigerant gas. Their service helps us keep our HVAC systems running smoothly throughout the summer.",
    icon: "👤"
  },
  {
    name: "Deepak Varma",
    position: "Logistics Manager - Bharat Logistics",
    feedback: "Efficient gas cylinder handling and delivery. Their safety protocols are impressive and give us peace of mind.",
    icon: "👤"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.5 } 
  },
};

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Client Reviews & Testimonials</h2>
          <p>Trusted by industry leaders, hospitals, and small businesses for over 8 years.</p>
        </motion.div>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -10, boxShadow: "0 15px 40px rgba(0, 0, 0, 0.15)" }}
            >
              <div className={styles.icon}>{testimonial.icon}</div>
              <p className={styles.feedback}>"{testimonial.feedback}"</p>
              <div className={styles.clientInfo}>
                <h4>{testimonial.name}</h4>
                <span className={styles.position}>{testimonial.position}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
