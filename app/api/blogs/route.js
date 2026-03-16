import { blogs } from "@/data/blogs";

export async function GET() {
  return Response.json(blogs);
}