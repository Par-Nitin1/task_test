import Head from "next/head";
import { useRouter } from "next/router";
import ProductInfo from "@/components/ProductDetail/ProductInfo/ProductInfo";
import Testimonials from "@/components/Home/Testimonials/Testimonials";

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

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;

  const product = products.find((p) => p.id === id);

  if (!product) return <div>Product not found</div>;

  return (
    <>
      <Head>
        <title>{product.name} | Endeavour Enterprise</title>
        <meta name="description" content={`High-quality ${product.name} provided by Endeavour Enterprise. Available at affordable rates.`} />
      </Head>
      <ProductInfo product={product} />
      <Testimonials />
    </>
  );
}
