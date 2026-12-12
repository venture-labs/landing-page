import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router";
import { useLocale } from "@/app/locale";
import { CTAS, EVENTS, PLACEMENTS, trackEvent } from "@/app/analytics";
import { BOOKING_URL } from "@/app/links";
import { isLeistungenHref, prefetchLeistungenPoster } from "@/app/prefetch";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navigationDE, navigationEN } from "@/data/navigation";
import svgPaths from "@/imports/🖌Homepage/svg-oa0apfkpzr";

function LogoMark() {
  return (
    <svg className="h-9 sm:h-11 w-auto" fill="none" viewBox="0 0 239 63" aria-label="VentureLabs">
      <g clipPath="url(#clip-nav-logo)">
        <path d={svgPaths.p36555900} fill="white" />
        <path d={svgPaths.p8830c00} fill="white" />
        <path d={svgPaths.p31cb1900} fill="white" />
        <path d={svgPaths.p3db48d80} fill="white" />
        <path d={svgPaths.p21b8e400} fill="white" />
        <path d={svgPaths.pe473100} fill="white" />
        <path d={svgPaths.p2a2d780} fill="white" />
        <path d={svgPaths.p1141d000} fill="white" />
        <path d={svgPaths.pd9aa300} fill="white" />
        <path d={svgPaths.p34fc9680} fill="white" />
        <path d={svgPaths.p34a98200} fill="white" />
        <path d={svgPaths.p104c2e00} fill="white" />
        <path d={svgPaths.p3b29af00} fill="white" />
        <path d={svgPaths.p8d7d8c0} fill="white" />
      </g>
      <defs>
        <clipPath id="clip-nav-logo">
          <rect fill="white" height="63" width="239" />
        </clipPath>
      </defs>
    </svg>
  );
}

function NavLink({
  item,
  onClick,
}: {
  item: { label: string; href: string };
  onClick?: () => void;
}) {
  const location = useLocation();
  const isRoute = item.href.startsWith("/") && !item.href.includes("#");
  const isActive = isRoute && location.pathname === item.href;

  const cls = `transition-colors tracking-[-0.02em] ${
    isActive ? "text-white" : "text-white/70 hover:text-white"
  }`;
  const style = { fontSize: "var(--text-body)" };

  if (isRoute) {
    return (
      <Link
        to={item.href}
        className={cls}
        style={style}
        onClick={onClick}
        {...(isLeistungenHref(item.href) && {
          onPointerDown: prefetchLeistungenPoster,
          onMouseEnter: prefetchLeistungenPoster,
          onFocus: prefetchLeistungenPoster,
        })}
      >
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} className={cls} style={style} onClick={onClick}>
      {item.label}
    </a>
  );
}

export function Navbar() {
  const { lang, localizedPath } = useLocale();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  // The poster is tiny (13 KB on a phone): fetch it once the page is idle, and
  // at the latest when the menu opens, so /leistungen opens with its picture.
  useEffect(() => {
    if (open) prefetchLeistungenPoster();
  }, [open]);
  useEffect(() => {
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(prefetchLeistungenPoster, { timeout: 5000 })
      : window.setTimeout(prefetchLeistungenPoster, 3000);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  const navigation = lang === "en" ? navigationEN : navigationDE;
  const navItems = navigation.map((item) => ({ ...item, href: localizedPath(item.href) }));

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0d13]/90 to-transparent backdrop-blur-[2px]" />
      <nav className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between gap-2">
        <Link
          to={{ pathname: localizedPath("/"), hash: "#top" }}
          aria-label="VentureLabs home"
          className="py-3 pr-2 sm:pr-6 shrink-0"
          onClick={() => {
            // Always land at the very top of the homepage, also when already there or on a scrolled page.
            setOpen(false);
            window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
          }}
        >
          <LogoMark />
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink item={item} />
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-6">
          <LanguageSwitcher />
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(EVENTS.callLinkClicked, PLACEMENTS.navbarDesktop, CTAS.bookCall)}
            className="flex items-center gap-2 bg-[#8129ff] hover:bg-[#9140ff] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
            style={{ fontSize: "var(--text-btn)" }}
          >
            {t("nav.bookCall")}
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-0.5 ml-auto">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(EVENTS.callLinkClicked, PLACEMENTS.navbarMobileBar, CTAS.bookCall)}
            className="inline-flex items-center whitespace-nowrap bg-[#8129ff] active:bg-[#9140ff] text-white font-semibold px-3 py-2 rounded-lg"
            style={{ fontSize: "var(--text-btn)" }}
          >
            {t("nav.bookCall")}
          </a>
        <button
          className="text-white p-1.5"
          onClick={() => setOpen(!open)}
          aria-label={open ? t("nav.menuClose") : t("nav.menuOpen")}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-20 left-0 right-0 bg-[#0e0d13]/95 backdrop-blur-md border-b border-white/10 px-6 py-6 flex flex-col gap-4"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              onClick={() => setOpen(false)}
            />
          ))}
          <div className="mt-2">
            <LanguageSwitcher />
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center bg-[#8129ff] text-white font-semibold px-5 py-3 rounded-lg"
            style={{ fontSize: "var(--text-btn)" }}
            onClick={() => {
              trackEvent(EVENTS.callLinkClicked, PLACEMENTS.navbarMobile, CTAS.bookCall);
              setOpen(false);
            }}
          >
            {t("nav.bookCall")}
          </a>
        </motion.div>
      )}
    </header>
  );
}
