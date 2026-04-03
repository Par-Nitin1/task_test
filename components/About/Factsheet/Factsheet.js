import styles from "./Factsheet.module.css";

export default function Factsheet() {
  const facts = [
    { label: "Nature of Business", value: "Wholesaler/Distributor" },
    { label: "Additional Business", value: "Retail Business" },
    { label: "Company CEO", value: "Khyati Krunalkumar Solanky" },
    { label: "Total Number of Employees", value: "Upto 10 People" },
    { label: "GST Registration Date", value: "01-07-2017" },
    { label: "Legal Status of Firm", value: "Proprietorship" },
    { label: "Annual Turnover", value: "40 L - 1.5 Cr" },
    { label: "GST Partner Name", value: "Khyati Prabhatsinh Thakor" },
    { label: "Statutory Profile", value: "GST No. 24AMOPT4980G1ZI" },
  ];

  return (
    <section className={styles.factsheet}>
      <div className={styles.container}>
        <h2>Factsheet</h2>
        <div className={styles.table}>
          {facts.map((fact, index) => (
            <div key={index} className={styles.row}>
              <div className={styles.label}>{fact.label}</div>
              <div className={styles.value}>{fact.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
