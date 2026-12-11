import { Outlet } from "react-router";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { loadSiteSettings } from "../features/profile";

export async function loader() {
  const settings = await loadSiteSettings();
  return { settings };
}

export default function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-5xl flex-1">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  );
}
