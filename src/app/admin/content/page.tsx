"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { towns } from "@/data/towns";
import type { CmsStore } from "@/lib/cms/types";

export default function AdminContentPage() {
  const [store, setStore] = useState<CmsStore | null>(null);
  const [townSlug, setTownSlug] = useState(towns[0]?.slug ?? "");
  const [description, setDescription] = useState("");
  const [history, setHistory] = useState("");
  const [richText, setRichText] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadStore = useCallback(async () => {
    const res = await fetch("/api/admin/content");
    if (!res.ok) return;
    const data = (await res.json()) as CmsStore;
    setStore(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStore();
  }, [loadStore]);

  useEffect(() => {
    const entry = store?.towns[townSlug];
    setDescription(entry?.description ?? "");
    setHistory(entry?.history ?? "");
    setRichText((entry?.richParagraphs ?? []).join("\n\n"));
  }, [store, townSlug]);

  const handleSave = async () => {
    setMessage("");
    const paragraphs = richText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        townSlug,
        data: {
          description,
          history,
          richParagraphs: paragraphs,
        },
      }),
    });

    if (!res.ok) {
      setMessage("保存失败");
      return;
    }
    const data = await res.json();
    setStore(data.store);
    setMessage("已保存");
  };

  if (loading) {
    return (
      <AdminShell title="内容管理">
        <p className="text-theme-muted">加载中…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell title="内容管理">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <label className="text-sm tracking-widest text-theme-muted">
          选择古镇
          <select
            value={townSlug}
            onChange={(e) => setTownSlug(e.target.value)}
            className="ml-3 rounded-sm border border-theme-border bg-theme-paper px-3 py-2 text-sm"
          >
            {towns.map((t) => (
              <option key={t.slug} value={t.slug}>{t.name}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={handleSave}
          className="btn-interactive rounded-sm bg-theme-cinnabar px-6 py-2 text-sm tracking-widest text-white"
        >
          保存修改
        </button>
        {message && (
          <span className="text-sm text-theme-celadon">{message}</span>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <label className="block">
          <span className="text-xs tracking-widest text-theme-muted">简介</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-3 text-sm leading-relaxed outline-none focus:border-theme-cinnabar"
          />
        </label>
        <label className="block">
          <span className="text-xs tracking-widest text-theme-muted">历史沿革</span>
          <textarea
            value={history}
            onChange={(e) => setHistory(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-3 text-sm leading-relaxed outline-none focus:border-theme-cinnabar"
          />
        </label>
      </div>

      <label className="mt-6 block">
        <span className="text-xs tracking-widest text-theme-muted">
          富文本段落（段落之间空一行）
        </span>
        <textarea
          value={richText}
          onChange={(e) => setRichText(e.target.value)}
          rows={12}
          className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-3 text-sm leading-loose outline-none focus:border-theme-cinnabar"
        />
      </label>

      {store?.towns[townSlug]?.images?.length ? (
        <div className="mt-8">
          <h2 className="font-serif text-lg font-bold tracking-widest">已爬取图片</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {store.towns[townSlug].images?.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-sm border border-theme-border"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="aspect-video w-full object-cover" />
                <figcaption className="p-2 text-xs text-theme-muted line-clamp-2">
                  {img.caption ?? img.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
