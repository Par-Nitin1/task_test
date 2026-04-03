import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerInfo}>
          <h3>Endeavour Enterprise</h3>
          <p>Wholesaler, Trader and Supplier of Industrial and Medical Gases.</p>
          <p>Established in 2016.</p>
        </div>
        <div className={styles.footerLinks}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/product">Products</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className={styles.footerContact}>
          <h4>Contact Us</h4>
          <p>Valsad, Gujarat, India</p>
          <p>GST: 24AMOPT4980G1ZI</p>
          <motion.button 
            className={styles.backToTop}
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            ↑ Back to Top
          </motion.button>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; {currentYear} Endeavour Enterprise. All rights reserved.</p>
      </div>
    </footer>
  );
}
