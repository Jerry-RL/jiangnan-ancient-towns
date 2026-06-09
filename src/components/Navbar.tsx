"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { towns } from "@/data/towns";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { useTheme } from "@/contexts/ThemeProvider";

const navLinks = [
  { href: "/", label: "首页" },
  ...towns.map((t) => ({ href: `/${t.slug}`, label: t.name })),
];

export const Navbar = () => {
  const pathname = usePathname();
  const { timeInfo, timeMode, theme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => setMenuOpen((prev) => !prev);
  const handleCloseMenu = () => setMenuOpen(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggleMenu();
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-theme-border bg-theme-nav backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
        aria-label="主导航"
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={handleCloseMenu}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-sm border-2 border-theme-cinnabar font-serif text-sm font-bold text-theme-cinnabar"
            aria-hidden="true"
          >
            江南
          </span>
          <div>
            <p className="font-serif text-lg font-bold tracking-widest text-theme-ink">
              三大古镇
            </p>
            <p className="text-xs tracking-[0.3em] text-theme-celadon">
              {theme.name} · {timeInfo.icon}
              {timeMode === "auto" ? "实时" : "预览"} · {timeInfo.name}
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link px-4 py-2 font-serif text-sm tracking-widest transition-colors ${
                      isActive
                        ? "text-theme-cinnabar"
                        : "text-theme-muted hover:text-theme-ink"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeSwitcher />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeSwitcher />
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            onClick={handleToggleMenu}
            onKeyDown={handleKeyDown}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            tabIndex={0}
          >
            <span
              className={`block h-0.5 w-5 bg-theme-ink transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-theme-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-theme-ink transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="dropdown-enter border-t border-theme-border bg-theme-paper px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 font-serif tracking-widest text-theme-ink"
                  onClick={handleCloseMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
