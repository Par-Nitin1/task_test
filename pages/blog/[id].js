import Head from "next/head";
import { useRouter } from "next/router";
import BlogContent from "@/components/BlogDetail/BlogContent/BlogContent";

const blogs = [
  { id: "importance-of-industrial-gases", title: "The Importance of Industrial Gases in Manufacturing", date: "Oct 15, 2023", excerpt: "Industrial gases play a crucial role in modern manufacturing processes...", image: "/blog1.jpg" },
  { id: "safety-handling-gas-cylinders", title: "Safety Tips for Handling Gas Cylinders", date: "Nov 02, 2023", excerpt: "Handling gas cylinders requires strict adherence to safety protocols...", image: "/blog2.jpg" },
  { id: "future-of-medical-oxygen", title: "The Future of Medical Oxygen Supply", date: "Dec 10, 2023", excerpt: "Medical oxygen is a vital resource for healthcare facilities around the world...", image: "/blog3.jpg" },
];

export default function BlogDetail() {
  const router = useRouter();
  const { id } = router.query;

  const blog = blogs.find((b) => b.id === id);

  if (!blog) return <div>Blog not found</div>;

  return (
    <>
      <Head>
        <title>{blog.title} | Endeavour Enterprise</title>
        <meta name="description" content={blog.excerpt} />
      </Head>
      <BlogContent blog={blog} />
    </>
  );
}
