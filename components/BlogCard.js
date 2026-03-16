import Link from 'next/link';

export default function BlogCard({blog}){
    return(
        <div className ="border p-4 rounded-lg shadow-md">
            <h2 className="text-xl font bold">{blog.title}</h2>

            <p className="text-gray-600 mt-2">{blog.content.slice(0,50)}...</p>


            <Link href={`/blog/${blog.id}`}
            className ="text-blue-500 mt-3 block">
                Read More
            </Link>
        </div>
    )
}