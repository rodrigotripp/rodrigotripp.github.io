import { Link, useLoaderData, type LoaderFunctionArgs } from "react-router";
import { PortableText } from "@portabletext/react";
import { PageCard } from "../components/PageCard";
import { TagList } from "../components/TagList";
import { loadBlogPost } from "../features/blog/post";
import { getFormattedDate } from "../lib/date";

export async function loader({ params }: LoaderFunctionArgs) {
  const post = await loadBlogPost(params.slug);

  if (!post) {
    throw new Response("Not Found", { status: 404 });
  }

  return { post };
}

export default function BlogPostPage() {
  const { post } = useLoaderData<typeof loader>();
  const publishedAt = getFormattedDate(post.publishedAt);

  return (
    <PageCard>
      <Link to="/blog" className="text-sm link mb-6 inline-block">
        ← Back to blog
      </Link>
      <article>
        <TagList tags={post.tags} className="mb-3" />
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        {publishedAt && (
          <p className="opacity-60 text-sm italic mb-6">{publishedAt}</p>
        )}
        {post.content && (
          <div className="blog-content prose max-w-none">
            <PortableText value={post.content} />
          </div>
        )}
      </article>
    </PageCard>
  );
}
