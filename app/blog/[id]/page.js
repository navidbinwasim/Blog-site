import { blogs } from "@/data/blogs";

export default async function BlogPage({ params }) {
  // If params is a promise, unwrap it
  const { id } = await params; 

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <div>Blog not found</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="mt-4 text-gray-700">{blog.content}</p>
    </div>
  );
}