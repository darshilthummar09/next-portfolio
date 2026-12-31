"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuMenu, LuX } from "react-icons/lu";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { INavItem } from "@/interfaces";
import DTMark from "./DTMark";

const sectionIdFromLink = (link: string) => {
  const id = link.replace("/#", "").replace("/", "");
  return id || "home";
};

const ease = [0.22, 1, 0.36, 1] as const;

const Header = ({
  navItems,
  className,
}: {
  navItems: INavItem[];
  className?: string;
}) => {
  const pathname = usePathname();
  const [activeLink, setActiveLink] = useState<string>(navItems[0]?.link ?? "/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // The last item (Contact) becomes the one button; the rest are quiet links.
  const contactItem = navItems.find((item) => item.link.includes("contact"));
  const linkItems = navItems.filter((item) => item !== contactItem);

  // Highlight whichever section is currently in view. Re-runs on navigation,
  // because the header stays mounted while the home sections come and go.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(sectionIdFromLink(item.link)))
      .filter((el): el is HTMLElement => !!el);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const matched = navItems.find(
            (item) => sectionIdFromLink(item.link) === entry.target.id
          );
          if (matched) setActiveLink(matched.link);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navItems, pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (link: string) => {
    setActiveLink(link);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-[5000] border-b transition-colors duration-200",
          scrolled
            ? "border-[var(--hairline)] bg-[var(--background)]/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
          className
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            onClick={() => handleLinkClick(navItems[0]?.link ?? "/")}
            className="flex items-center gap-3 shrink-0"
            title="Darshil Thummar"
          >
            <DTMark className="h-7 w-7 text-[var(--primaryColor)]" />
            <span className="text-[16px] font-medium leading-none text-primary">
              Darshil Thummar
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {linkItems.map((navItem) => {
              const isActive = pathname === "/" && activeLink === navItem.link;
              return (
                <Link
                  key={navItem.link}
                  href={navItem.link}
                  onClick={() => handleLinkClick(navItem.link)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "h-9 px-3 inline-flex items-center rounded-lg text-[14px] transition-colors duration-150",
                    isActive
                      ? "text-primary bg-[var(--raised)]"
                      : "text-secondary hover:text-primary"
                  )}
                >
                  {navItem.name}
                </Link>
              );
            })}
            {contactItem && (
              <Link
                href={contactItem.link}
                onClick={() => handleLinkClick(contactItem.link)}
                className="btn btn-primary btn-sm ml-3"
              >
                Get in touch
              </Link>
            )}
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--hairline-strong)] bg-[var(--raised)] text-primary"
          >
            {mobileOpen ? <LuX size={18} strokeWidth={1.5} /> : <LuMenu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 z-[4998] bg-black/50"
            />
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease }}
              className="md:hidden fixed top-[72px] inset-x-4 z-[4999] card p-2"
            >
              {navItems.map((navItem) => {
                const isActive = pathname === "/" && activeLink === navItem.link;
                return (
                  <Link
                    key={`mobile-${navItem.link}`}
                    href={navItem.link}
                    onClick={() => handleLinkClick(navItem.link)}
                    className={cn(
                      "flex h-11 items-center px-3 rounded-lg text-[15px] transition-colors duration-150",
                      isActive ? "bg-[var(--raised)] text-primary" : "text-secondary hover:text-primary"
                    )}
                  >
                    {navItem.name}
                  </Link>
                );
              })}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
