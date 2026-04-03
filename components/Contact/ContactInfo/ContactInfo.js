import styles from "./ContactInfo.module.css";

export default function ContactInfo() {
  return (
    <div className={styles.contactInfo}>
      <h2>Contact Information</h2>
      <p>Feel free to reach out to us for any inquiries or orders.</p>
      <div className={styles.infoItems}>
        <div className={styles.infoItem}>
          <div className={styles.icon}>📍</div>
          <div className={styles.text}>
            <h3>Address</h3>
            <p>Valsad, Gujarat, India</p>
          </div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.icon}>📞</div>
          <div className={styles.text}>
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.icon}>📧</div>
          <div className={styles.text}>
            <h3>Email</h3>
            <p>info@endeavourenterprise.com</p>
          </div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.icon}>🏢</div>
          <div className={styles.text}>
            <h3>GST No.</h3>
            <p>24AMOPT4980G1ZI</p>
          </div>
        </div>
      </div>
    </div>
  );
}
