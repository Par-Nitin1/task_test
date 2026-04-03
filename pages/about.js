import Head from "next/head";
import CompanyProfile from "@/components/About/CompanyProfile/CompanyProfile";
import Factsheet from "@/components/About/Factsheet/Factsheet";

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | Endeavour Enterprise - Gas Wholesaler in India</title>
        <meta name="description" content="Learn about Endeavour Enterprise, established in 2016 in Valsad, Gujarat. We are a leading wholesaler of industrial and medical gases with a focus on quality and reliability." />
        <meta name="keywords" content="About Endeavour Enterprise, Gas Wholesaler India, Industrial Gas Company, Medical Gas Supplier Gujarat" />
        <link rel="canonical" href="https://endeavourenterprise.com/about" />
      </Head>
      <CompanyProfile />
      <Factsheet />
    </>
  );
}
