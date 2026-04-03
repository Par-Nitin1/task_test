import styles from "./BlogContent.module.css";

export default function BlogContent({ blog }) {
  if (!blog) return null;

  return (
    <article className={styles.blogContent}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.date}>{blog.date}</span>
          <h1>{blog.title}</h1>
          <div className={styles.image}>
            <img src={blog.image} alt={blog.title} />
          </div>
        </div>
        <div className={styles.text}>
          <p>
            Industrial gases are a group of gases that are specifically manufactured 
            for use in industry and are also at ambient temperature and pressure. 
            They are gas (as opposed to liquid or solid), although they may be 
            stored as liquids or solids.
          </p>
          <p>
            The main gases provided are nitrogen, oxygen, carbon dioxide, argon, 
            hydrogen, helium and acetylene; although many other gases and mixtures 
            are available in gas cylinders.
          </p>
          <p>
            The industry producing these gases is also known as the industrial 
            gas industry, which is seen as also encompassing the supply of 
            equipment and technology to use the gases.
          </p>
          <h3>The Role of Quality Assurance</h3>
          <p>
            At Endeavour Enterprise, we ensure that all our products meet the 
            highest quality standards. Our vendors are carefully selected based 
            on their reliability and commitment to excellence.
          </p>
          <blockquote>
            "Quality is not an act, it is a habit. We strive to provide the 
            best possible service to our clients every day."
          </blockquote>
          <p>
            Whether you need gases for industrial manufacturing or medical 
            purposes, you can count on us for timely delivery and unadulterated 
            quality.
          </p>
        </div>
      </div>
    </article>
  );
}
