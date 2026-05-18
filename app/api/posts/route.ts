import { NextRequest, NextResponse } from "next/server";
import { getPaginatedPosts, getPostsByTag, getPostsByCategory } from "@/lib/posts";

export async function GET(req: NextRequest) {
  const page = parseInt(req.nextUrl.searchParams.get("page") ?? "1", 10);
  const filter = req.nextUrl.searchParams.get("filter");
  const value = req.nextUrl.searchParams.get("value");

  let data;
  if (filter === "tag" && value) {
    data = await getPostsByTag(value, page);
  } else if (filter === "category" && value) {
    data = await getPostsByCategory(value, page);
  } else {
    data = await getPaginatedPosts(page);
  }

  return NextResponse.json(data);
}
