"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { href: "/admin", label: "概览" },
  { href: "/admin/content", label: "古镇内容" },
  { href: "/admin/spots", label: "景点管理" },
  { href: "/admin/scrape", label: "图文爬取" },
];

export const AdminShell = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-theme-border bg-theme-stat-bg text-theme-stat-text">
        <div className="border-b border-white/10 p-6">
          <p className="font-serif text-lg font-bold tracking-widest">江南古镇</p>
          <p className="mt-1 text-xs tracking-[0.3em] text-white/50">后台管理</p>
        </div>
        <nav className="p-4" aria-label="后台导航">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-sm px-3 py-2 text-sm tracking-widest transition-colors ${
                      active
                        ? "bg-white/10 text-theme-gold"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-white/10 p-4">
          <Link
            href="/"
            className="block text-xs tracking-widest text-white/50 hover:text-white"
          >
            ← 返回前台
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 text-xs tracking-widest text-white/50 hover:text-white"
          >
            退出登录
          </button>
        </div>
      </aside>
      <div className="flex-1">
        <header className="border-b border-theme-border bg-theme-card px-8 py-5">
          <h1 className="font-serif text-2xl font-bold tracking-widest text-theme-ink">
            {title}
          </h1>
        </header>
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
};
