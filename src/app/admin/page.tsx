import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { readCmsStore } from "@/lib/cms/store";
import { towns } from "@/data/towns";

export default function AdminDashboardPage() {
  const cms = readCmsStore();
  const townCount = Object.keys(cms.towns).length;
  const spotCount = Object.values(cms.towns).reduce(
    (n, t) => n + Object.keys(t.spots ?? {}).length,
    0,
  );

  return (
    <AdminShell title="管理概览">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-sm border border-theme-border bg-theme-card p-6">
          <p className="text-xs tracking-widest text-theme-muted">古镇子站</p>
          <p className="mt-2 font-serif text-3xl font-bold text-theme-cinnabar">
            {towns.length}
          </p>
        </div>
        <div className="rounded-sm border border-theme-border bg-theme-card p-6">
          <p className="text-xs tracking-widest text-theme-muted">CMS 已收录古镇</p>
          <p className="mt-2 font-serif text-3xl font-bold text-theme-celadon">
            {townCount}
          </p>
        </div>
        <div className="rounded-sm border border-theme-border bg-theme-card p-6">
          <p className="text-xs tracking-widest text-theme-muted">景点图文条目</p>
          <p className="mt-2 font-serif text-3xl font-bold text-theme-gold">
            {spotCount}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-sm border border-theme-border bg-theme-accent-light p-6">
        <h2 className="font-serif text-lg font-bold tracking-widest">快捷操作</h2>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link
            href="/admin/scrape"
            className="btn-interactive rounded-sm bg-theme-cinnabar px-6 py-2 text-sm tracking-widest text-white"
          >
            爬取百科图文
          </Link>
          <Link
            href="/admin/content"
            className="btn-interactive rounded-sm border border-theme-border px-6 py-2 text-sm tracking-widest text-theme-ink"
          >
            编辑内容
          </Link>
        </div>
        {cms.lastScrapedAt && (
          <p className="mt-4 text-xs text-theme-muted">
            上次爬取：{new Date(cms.lastScrapedAt).toLocaleString("zh-CN")}
          </p>
        )}
      </div>

      {cms.scrapes[0] && (
        <div className="mt-6 rounded-sm border border-theme-border p-6">
          <h2 className="font-serif text-lg font-bold tracking-widest">最近爬取</h2>
          <p className="mt-2 text-sm text-theme-muted">
            成功 {cms.scrapes[0].success} · 失败 {cms.scrapes[0].failed}
          </p>
          <p className="mt-1 text-xs text-theme-muted">{cms.scrapes[0].message}</p>
        </div>
      )}
    </AdminShell>
  );
}
