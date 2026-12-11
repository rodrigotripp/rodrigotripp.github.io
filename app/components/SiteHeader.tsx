import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { useSiteSettings } from "../features/profile";
import { NAV_LINKS } from "../lib/site";

export function SiteHeader() {
  const settings = useSiteSettings();
  const name = settings?.name ?? "Rodrigo Tripp";
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="print:hidden sticky top-0 z-40 px-4 pt-4 md:px-8">
        <div className="card flex items-center justify-between gap-4 !rounded-full !py-2 !pr-2 !pl-5 backdrop-blur">
          <NavLink to="/" className="font-display text-xl font-bold">
            {name}
          </NavLink>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="site-drawer"
            onClick={() => setOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className="drawer-backdrop print:hidden"
        data-open={open}
        onClick={() => setOpen(false)}
      />
      <aside
        id="site-drawer"
        className="drawer print:hidden"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="font-display text-xl font-bold">Menu</span>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav>
          <ul className="space-y-1">
            {NAV_LINKS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="nav-link text-lg">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
