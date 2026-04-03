import Head from "next/head";
import BlogList from "@/components/Blog/BlogList/BlogList";

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog | Endeavour Enterprise</title>
        <meta name="description" content="Stay updated with the latest news and insights from the industrial and medical gas industry." />
      </Head>
      <BlogList />
    </>
  );
}
