import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <motion.div 
          className={styles.logo}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link href="/">Endeavour Enterprise</Link>
        </motion.div>
        <nav className={styles.nav}>
          <ul>
            <li>
              <Link href="/">
                <motion.span whileHover={{ color: "#0070f3" }}>Home</motion.span>
              </Link>
            </li>
            <li>
              <Link href="/about">
                <motion.span whileHover={{ color: "#0070f3" }}>About</motion.span>
              </Link>
            </li>
            <li>
              <Link href="/product">
                <motion.span whileHover={{ color: "#0070f3" }}>Product</motion.span>
              </Link>
            </li>
            <li>
              <Link href="/blog">
                <motion.span whileHover={{ color: "#0070f3" }}>Blog</motion.span>
              </Link>
            </li>
            <li>
              <Link href="/contact">
                <motion.span whileHover={{ color: "#0070f3" }}>Contact</motion.span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
