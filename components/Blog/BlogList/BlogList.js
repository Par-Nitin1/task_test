import Link from "next/link";
import styles from "./BlogList.module.css";

const blogs = [
  { id: "importance-of-industrial-gases", title: "The Importance of Industrial Gases in Manufacturing", date: "Oct 15, 2023", excerpt: "Industrial gases play a crucial role in modern manufacturing processes...", image: "/blog1.jpg" },
  { id: "safety-handling-gas-cylinders", title: "Safety Tips for Handling Gas Cylinders", date: "Nov 02, 2023", excerpt: "Handling gas cylinders requires strict adherence to safety protocols...", image: "/blog2.jpg" },
  { id: "future-of-medical-oxygen", title: "The Future of Medical Oxygen Supply", date: "Dec 10, 2023", excerpt: "Medical oxygen is a vital resource for healthcare facilities around the world...", image: "/blog3.jpg" },
];

export default function BlogList() {
  return (
    <section className={styles.blogList}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Our Blog</h1>
          <p>Stay updated with the latest news and insights from the gas industry.</p>
        </div>
        <div className={styles.grid}>
          {blogs.map((blog) => (
            <div key={blog.id} className={styles.card}>
              <div className={styles.image}>
                <img src={blog.image} alt={blog.title} />
              </div>
              <div className={styles.content}>
                <span className={styles.date}>{blog.date}</span>
                <h3>{blog.title}</h3>
                <p>{blog.excerpt}</p>
                <Link href={`/blog/${blog.id}`} className={styles.readMore}>
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
