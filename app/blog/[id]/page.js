import {blogs} from "@/data/blogs";

export default function BlogPage({params}){
    const blog = blogs.find((b)=> b.id == Number(params.id));

    if(!blog){
        return <div>Blog not found</div>;
    }

    return(
        <div>
            <h1 className ="text-3xl font-bold">
                {blog.title}
            </h1>

            <p className="mt-4 text-grey-700">
                {blog.content}
            </p>
        </div>
    );
}