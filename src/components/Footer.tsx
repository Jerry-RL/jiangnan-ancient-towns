import Link from "next/link";
import { towns } from "@/data/towns";

export const Footer = () => {
  return (
    <footer className="border-t border-theme-border bg-theme-footer-bg text-theme-footer-text">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center border-2 border-theme-gold font-serif text-sm font-bold text-theme-gold">
                江南
              </span>
              <div>
                <p className="font-serif text-xl font-bold tracking-widest">
                  三大古镇
                </p>
                <p className="text-xs tracking-[0.2em] text-theme-gold/80">
                  国家5A级旅游景区
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              周庄、乌镇、河下古镇，三座千年水乡，三种江南韵味。在此开启您的水乡之旅。
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-sm font-bold tracking-[0.3em] text-theme-gold">
              景区导航
            </h3>
            <ul className="space-y-2">
              {towns.map((town) => (
                <li key={town.slug}>
                  <Link
                    href={`/${town.slug}`}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100 hover:text-theme-gold"
                  >
                    {town.name} · {town.subtitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-sm font-bold tracking-[0.3em] text-theme-gold">
              服务咨询
            </h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>全国旅游服务热线：12301</li>
              <li>周庄：0512-57211616</li>
              <li>乌镇：0573-88731088</li>
              <li>河下：0517-80999999</li>
            </ul>
          </div>
        </div>

        <div className="scroll-divider mt-12 mb-6" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs opacity-50 md:flex-row">
          <p>© 2026 江南三大古镇旅游门户 · 设计展示项目</p>
          <div className="flex items-center gap-4 tracking-widest">
            <p>小桥流水 · 粉墙黛瓦 · 千年文脉</p>
            <Link href="/admin/login" className="opacity-60 hover:opacity-100 hover:text-theme-gold">
              管理
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
