import Head from "next/head";
import Hero from "@/components/Home/Hero/Hero";
import AboutSection from "@/components/Home/AboutSection/AboutSection";
import ProductSection from "@/components/Home/ProductSection/ProductSection";
import WhyChooseUs from "@/components/Home/WhyChooseUs/WhyChooseUs";
import Services from "@/components/Home/Services/Services";
import Industries from "@/components/Home/Industries/Industries";
import Testimonials from "@/components/Home/Testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <Head>
        <title>Endeavour Enterprise | Industrial & Medical Gas Supplier Valsad, India</title>
        <meta name="description" content="Leading Wholesaler and Supplier of Nitrogen Gas Cylinder, Carbon Dioxide, Hydrogen, Helium, UHP Oxygen, Argon, and R134A Refrigerant Gas. Established 2016 in Valsad, Gujarat." />
        <meta name="keywords" content="Industrial Gas Cylinder, Medical Oxygen Gas, Nitrogen Gas Supplier, CO2 Gas Trader, Argon Gas Mixture, Helium Gas, Refrigerant Gas, Valsad, Gujarat, India" />
        <meta property="og:title" content="Endeavour Enterprise | Industrial & Medical Gas Supplier" />
        <meta property="og:description" content="Wholesaler, Trader and Supplier of high-purity Industrial and Medical Gases in India. High-quality products at affordable rates." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://endeavourenterprise.com" />
        <link rel="canonical" href="https://endeavourenterprise.com" />
      </Head>
      <Hero />
      <WhyChooseUs />
      <AboutSection />
      <Services />
      <ProductSection />
      <Industries />
      <Testimonials />
    </>
  );
}
