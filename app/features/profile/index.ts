import { useRouteLoaderData } from "react-router";
import type { SiteSettings } from "../../types/api";

export { loadSiteSettings } from "./siteSettings";

export function useSiteSettings() {
  const data = useRouteLoaderData<{ settings?: SiteSettings | null }>(
    "routes/_layout",
  );

  return data?.settings;
}
