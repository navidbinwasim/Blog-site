import {blogs} from "@/data/blogs";
import BlogCard from "@/components/BlogCard";

export default function Home(){
  return(
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Blog Posts
      </h1>
      <div className ="grid grid-cols-3 gap-6">
        {blogs.map((blog)=>(
          <BlogCard key={blog.id} blog={blog}/>
        ))
          
        }
      </div>
    </div>
  )
}