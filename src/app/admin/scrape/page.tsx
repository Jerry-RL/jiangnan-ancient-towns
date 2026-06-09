"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

type ScrapeResponse = {
  success: number;
  failed: number;
  log: { message: string; time: string };
};

export default function AdminScrapePage() {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ScrapeResponse | null>(null);
  const [error, setError] = useState("");

  const handleScrape = async () => {
    setRunning(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/admin/scrape", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "爬取失败");
        return;
      }
      setResult(data as ScrapeResponse);
    } catch {
      setError("网络错误，请稍后重试");
    } finally {
      setRunning(false);
    }
  };

  return (
    <AdminShell title="图文爬取">
      <div className="max-w-2xl rounded-sm border border-theme-border bg-theme-card p-8">
        <h2 className="font-serif text-xl font-bold tracking-widest">维基百科 + Wikimedia</h2>
        <p className="mt-3 text-sm leading-relaxed text-theme-muted">
          从中文维基百科抓取古镇与景点的正文段落，并从 Wikimedia Commons 下载配图到
          <code className="mx-1 rounded bg-theme-accent-light px-1">public/media/cms/</code>，
          写入 <code className="mx-1 rounded bg-theme-accent-light px-1">data/cms-store.json</code>。
        </p>
        <ul className="mt-4 space-y-2 text-sm text-theme-muted">
          <li>· 三大古镇 + 12 个核心景点</li>
          <li>· 自动分段、下载图片、合并到 CMS</li>
          <li>· 前台子站与景点详情页自动读取</li>
        </ul>

        <button
          type="button"
          onClick={handleScrape}
          disabled={running}
          className="btn-interactive mt-8 rounded-sm bg-theme-cinnabar px-8 py-3 font-serif text-sm tracking-[0.3em] text-white disabled:opacity-60"
        >
          {running ? "爬取中，请稍候…" : "开始爬取图文"}
        </button>

        {error && <p className="mt-4 text-sm text-theme-cinnabar">{error}</p>}

        {result && (
          <div className="mt-6 rounded-sm border border-theme-celadon/30 bg-theme-accent-light p-4">
            <p className="font-serif font-bold tracking-widest text-theme-celadon">
              爬取完成
            </p>
            <p className="mt-2 text-sm text-theme-muted">
              成功 {result.success} 项 · 失败 {result.failed} 项
            </p>
            <p className="mt-1 text-xs text-theme-muted">{result.log.message}</p>
            <p className="mt-1 text-xs text-theme-muted">
              {new Date(result.log.time).toLocaleString("zh-CN")}
            </p>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
