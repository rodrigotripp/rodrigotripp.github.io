import { SocialIcon } from "react-social-icons";
import { useSiteSettings } from "../features/profile";
import { DEFAULT_SOCIAL_LINKS } from "../lib/site";

export function SiteFooter() {
  const settings = useSiteSettings();
  const social = { ...DEFAULT_SOCIAL_LINKS, ...settings?.socialLinks };

  return (
    <footer className="print:hidden flex flex-col items-center gap-4 px-4 py-10 opacity-90">
      <ul className="social-row flex gap-3">
        {Object.values(social).map((url) => (
          <li key={url}>
            <SocialIcon url={url} />
          </li>
        ))}
      </ul>
      <p className="text-sm opacity-60">
        © {new Date().getFullYear()} Rodrigo Tripp
      </p>
    </footer>
  );
}
