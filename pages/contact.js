import Head from "next/head";
import ContactForm from "@/components/Contact/ContactForm/ContactForm";
import ContactInfo from "@/components/Contact/ContactInfo/ContactInfo";
import styles from "@/styles/Contact.module.css";

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Us | Endeavour Enterprise - Gas Supplier in Valsad</title>
        <meta name="description" content="Contact Endeavour Enterprise for your industrial and medical gas needs. Located in Valsad, Gujarat, we offer reliable gas cylinder supply." />
        <meta name="keywords" content="Contact Gas Supplier, Industrial Gas Quote, Medical Oxygen Valsad, Gas Cylinder Enquiry" />
        <link rel="canonical" href="https://endeavourenterprise.com/contact" />
      </Head>
      <section className={styles.contactPage}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.info}>
              <ContactInfo />
            </div>
            <div className={styles.form}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
