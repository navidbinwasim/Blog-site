import Link from "next/link";
import {blogs} from "@/data/blogs";
export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4">
      <ul className="flex gap-6">
        <li>
          <Link href="/">Home</Link>
        </li>

        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}

        
      </ul>
    </nav>
  );
}