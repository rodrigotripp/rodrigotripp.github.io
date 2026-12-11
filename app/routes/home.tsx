import { Link, useLoaderData } from "react-router";
import { Panel } from "../components/Panel";
import { useSiteSettings } from "../features/profile";
import { loadBlogList } from "../features/blog/data";
import { getFormattedDate } from "../lib/date";

export async function loader() {
  const posts = await loadBlogList();
  return { latestPost: posts?.[0] ?? null };
}

export default function Home() {
  const { latestPost } = useLoaderData<typeof loader>();
  const settings = useSiteSettings();

  const name = settings?.name ?? "Rodrigo Tripp";
  const photoUrl = settings?.photo?.asset?.url;
  const slug = latestPost?.slug?.current;

  return (
    <div className="space-y-6 p-4 md:p-8">
      <section className="grid items-center gap-8 py-6 md:grid-cols-[auto_1fr] md:py-12">
        {photoUrl && (
          <img
            src={photoUrl}
            alt={name}
            className="h-36 w-36 rounded-full object-cover shadow-xl ring-8 ring-white md:h-44 md:w-44"
          />
        )}
        <div>
          <h1 className="text-5xl font-bold md:text-6xl">{name}</h1>
          <p className="mt-4 max-w-xl whitespace-pre-line text-lg opacity-80">
            {settings?.bio}
          </p>
          {settings?.currentEmployer && (
            <p className="mt-4">
              <span className="tag">
                Working for {settings.currentEmployer}
              </span>
            </p>
          )}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Link to="/about" className="block">
          <Panel tone="coral" className="h-full">
            <h2 className="text-2xl font-bold">Experience</h2>
            <p className="mt-2 opacity-80">
              Where I've worked and what I work with.
            </p>
            <p className="mt-4 font-semibold">View CV →</p>
          </Panel>
        </Link>

        <Link to={slug ? `/blog/${slug}` : "/blog"} className="block">
          <Panel tone="sun" className="h-full">
            <h2 className="text-2xl font-bold">
              {latestPost ? "Latest post" : "Blog"}
            </h2>
            {latestPost ? (
              <>
                <p className="mt-2 font-semibold">{latestPost.title}</p>
                <p className="text-sm opacity-60">
                  {getFormattedDate(latestPost.publishedAt)}
                </p>
              </>
            ) : (
              <p className="mt-2 opacity-80">Thoughts and notes.</p>
            )}
            <p className="mt-4 font-semibold">Read →</p>
          </Panel>
        </Link>

        <Link to="/music" className="block">
          <Panel tone="grape" className="h-full">
            <h2 className="text-2xl font-bold">Music 🎵</h2>
            <p className="mt-2 opacity-80">
              Original productions and experiments.
            </p>
            <p className="mt-4 font-semibold">Listen →</p>
          </Panel>
        </Link>
      </div>
    </div>
  );
}
