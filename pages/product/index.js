import Head from "next/head";
import ProductList from "@/components/Product/ProductList/ProductList";
import Testimonials from "@/components/Home/Testimonials/Testimonials";

export default function Product() {
  return (
    <>
      <Head>
        <title>Our Products | Industrial & Medical Gases - Endeavour Enterprise</title>
        <meta name="description" content="Browse our wide range of industrial and medical gas products including Oxygen, Nitrogen, CO2, Argon, and Helium cylinders. High purity and affordable rates." />
        <meta name="keywords" content="Gas Products, Industrial Oxygen, Liquid Nitrogen, CO2 Cylinders, Argon Gas, Helium Supply" />
        <link rel="canonical" href="https://endeavourenterprise.com/product" />
      </Head>
      <ProductList />
      <Testimonials />
    </>
  );
}
