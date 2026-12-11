import { PageCard } from "../components/PageCard";

export default function Music() {
  return (
    <PageCard>
      <h2 className="text-4xl font-bold mb-2">Music</h2>
      <p className="opacity-70 mb-6">
        My tracks on SoundCloud — a mix of original productions and experiments.
      </p>
      <iframe
        title="Rodrigo Tripp on SoundCloud"
        width="100%"
        height="450"
        scrolling="no"
        allow="autoplay"
        src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/ronsumusic&color=%23ff6f59&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
        className="rounded-2xl"
      />
      <p className="opacity-60 text-sm mt-4">
        Follow me on{" "}
        <a
          href="https://soundcloud.com/ronsumusic"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          soundcloud.com/ronsumusic
        </a>
      </p>
    </PageCard>
  );
}
