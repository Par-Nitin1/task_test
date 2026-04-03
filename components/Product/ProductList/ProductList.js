import Link from "next/link";
import styles from "./ProductList.module.css";

const products = [
  { id: "nitrogen-gas-cylinder", name: "Nitrogen Gas Cylinder", image: "/nitrogen-gas.jpg", category: "Industrial Gas" },
  { id: "carbon-dioxide-gas", name: "Carbon Dioxide Gas", image: "/co2-gas.jpg", category: "Industrial Gas" },
  { id: "hydrogen-gas", name: "Hydrogen Gas", image: "/hydrogen-gas.jpg", category: "Industrial Gas" },
  { id: "helium-gas-cylinder", name: "Helium Gas Cylinder", image: "/helium-gas.jpg", category: "Industrial Gas" },
  { id: "liquid-uhp-oxygen-gas-cylinder", name: "Liquid UHP Oxygen Gas Cylinder", image: "/oxygen-gas.jpg", category: "UHP Gas" },
  { id: "industrial-oxygen-gas", name: "Industrial Oxygen Gas", image: "/industrial-oxygen.jpg", category: "Industrial Gas" },
  { id: "argon-gas", name: "Argon Gas", image: "/argon-gas.jpg", category: "Industrial Gas" },
  { id: "r134a-refrigerant-gas", name: "R134A Refrigerant Gas", image: "/r134a-gas.jpg", category: "Refrigerant Gas" },
  { id: "zero-air-cylinders", name: "Zero Air Cylinders", image: "/zero-air.jpg", category: "Industrial Gas" },
];

export default function ProductList() {
  return (
    <section className={styles.productList}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Our Products</h1>
          <p>Explore our wide range of industrial, medical, and specialty gases.</p>
        </div>
        <div className={styles.grid}>
          {products.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.image}>
                <img src={product.image} alt={product.name} />
              </div>
              <div className={styles.content}>
                <span className={styles.category}>{product.category}</span>
                <h3>{product.name}</h3>
                <Link href={`/product/${product.id}`} className={styles.viewBtn}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
