"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { towns } from "@/data/towns";
import type { CmsStore } from "@/lib/cms/types";

export default function AdminSpotsPage() {
  const [store, setStore] = useState<CmsStore | null>(null);
  const [townSlug, setTownSlug] = useState(towns[0]?.slug ?? "");
  const [spotId, setSpotId] = useState("");
  const [description, setDescription] = useState("");
  const [richText, setRichText] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const town = towns.find((t) => t.slug === townSlug);
  const spots = town?.spots ?? [];

  const loadStore = useCallback(async () => {
    const res = await fetch("/api/admin/content");
    if (!res.ok) return;
    setStore((await res.json()) as CmsStore);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStore();
  }, [loadStore]);

  useEffect(() => {
    if (!spotId && spots[0]) setSpotId(spots[0].id);
  }, [townSlug, spots, spotId]);

  useEffect(() => {
    const spotCms = store?.towns[townSlug]?.spots?.[spotId];
    setDescription(spotCms?.description ?? spots.find((s) => s.id === spotId)?.description ?? "");
    setRichText((spotCms?.richParagraphs ?? []).join("\n\n"));
  }, [store, townSlug, spotId, spots]);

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
        spotId,
        spotData: { description, richParagraphs: paragraphs },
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
      <AdminShell title="景点管理">
        <p className="text-theme-muted">加载中…</p>
      </AdminShell>
    );
  }

  const spotImages = store?.towns[townSlug]?.spots?.[spotId]?.images ?? [];

  return (
    <AdminShell title="景点管理">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <label className="text-sm tracking-widest text-theme-muted">
          古镇
          <select
            value={townSlug}
            onChange={(e) => {
              setTownSlug(e.target.value);
              setSpotId("");
            }}
            className="ml-3 rounded-sm border border-theme-border bg-theme-paper px-3 py-2 text-sm"
          >
            {towns.map((t) => (
              <option key={t.slug} value={t.slug}>{t.name}</option>
            ))}
          </select>
        </label>
        <label className="text-sm tracking-widest text-theme-muted">
          景点
          <select
            value={spotId}
            onChange={(e) => setSpotId(e.target.value)}
            className="ml-3 rounded-sm border border-theme-border bg-theme-paper px-3 py-2 text-sm"
          >
            {spots.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={handleSave}
          className="btn-interactive rounded-sm bg-theme-cinnabar px-6 py-2 text-sm tracking-widest text-white"
        >
          保存
        </button>
        {message && <span className="text-sm text-theme-celadon">{message}</span>}
      </div>

      <label className="block">
        <span className="text-xs tracking-widest text-theme-muted">景点简介</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-3 text-sm leading-relaxed outline-none focus:border-theme-cinnabar"
        />
      </label>

      <label className="mt-6 block">
        <span className="text-xs tracking-widest text-theme-muted">
          深度阅读段落（段落之间空一行）
        </span>
        <textarea
          value={richText}
          onChange={(e) => setRichText(e.target.value)}
          rows={12}
          className="mt-2 w-full rounded-sm border border-theme-border bg-theme-paper px-4 py-3 text-sm leading-loose outline-none focus:border-theme-cinnabar"
        />
      </label>

      {spotImages.length > 0 && (
        <div className="mt-8">
          <h2 className="font-serif text-lg font-bold tracking-widest">已爬取图片</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {spotImages.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-sm border border-theme-border"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="aspect-video w-full object-cover" />
              </figure>
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
