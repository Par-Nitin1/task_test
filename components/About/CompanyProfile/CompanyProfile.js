import styles from "./CompanyProfile.module.css";

export default function CompanyProfile() {
  return (
    <section className={styles.profile}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Company Profile</h1>
          <p>Learn more about Endeavour Enterprise and our commitment to excellence.</p>
        </div>
        <div className={styles.content}>
          <div className={styles.text}>
            <p>Endeavour Enterprise was established in the year 2016. We are the leading Wholesaler, Trader and Supplier of Nitrogen Gas Cylinder, Carbon Dioxide Gas, Hydrogen, Gas, Helium Gas Cylinder, Liquid UHP Oxygen Gas Cylinder, Industrial Oxygen Gas, Argon Gas, R134A Refrigerant Gas, Zero Air Cylinders. These products are widely demanded by the valuable clientele. These are available at very affordable rates.</p>
            <p>We are backed with authentic vendor base, which allow us to offer our valuable clients' quality assured products. Our vendors have been selected by reliable procurement agents after extensive research. We are further ensured by our vendors that the offered products are thoroughly tested on various quality parameters in order to deliver unadulterated range of products at clients’ end.</p>
            <p>These vendors are backed with highly skilled professionals, who process and pack the offered products hygienically in order to meet international quality standards.</p>
          </div>
          <div className={styles.image}>
            <img src="/company-profile.jpg" alt="Endeavour Enterprise Office" />
          </div>
        </div>
      </div>
    </section>
  );
}
