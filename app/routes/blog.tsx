import { Link, useLoaderData } from "react-router";
import { PageCard } from "../components/PageCard";
import { TagList } from "../components/TagList";
import { loadBlogList } from "../features/blog/data";
import { getFormattedDate } from "../lib/date";

export async function loader() {
  const posts = await loadBlogList();
  return { posts };
}

export default function Blog() {
  const { posts } = useLoaderData<typeof loader>();
  const safePosts = posts ?? [];

  return (
    <PageCard>
      <h2 className="text-4xl font-bold mb-6">Blog</h2>
      <div className="space-y-6">
        {safePosts.map((post) => {
          const slug = post.slug?.current;
          const publishedAt = getFormattedDate(post.publishedAt);

          if (!slug) {
            return null;
          }

          return (
            <article key={post._id} className="card-flat">
              <TagList tags={post.tags} />
              <h3 className="text-xl font-bold mb-1">
                <Link to={`/blog/${slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>
              {publishedAt && (
                <p className="opacity-60 text-sm italic mb-3">{publishedAt}</p>
              )}
              <p className="opacity-80">{post.excerpt}</p>
              <Link
                to={`/blog/${slug}`}
                className="inline-block mt-3 text-sm link"
              >
                Read more →
              </Link>
            </article>
          );
        })}
        {safePosts.length === 0 && (
          <p className="opacity-60">No posts yet. Check back soon!</p>
        )}
      </div>
    </PageCard>
  );
}
