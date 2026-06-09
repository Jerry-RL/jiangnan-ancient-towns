/**
 * 媒体资源爬取/下载脚本
 * 从 Wikimedia Commons、Mixkit 及景区官网 OG 图爬取图片与视频
 *
 * 用法: node scripts/fetch-media.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const manifest = JSON.parse(
  fs.readFileSync(path.join(__dirname, "media-manifest.json"), "utf-8"),
);

const ensureDir = (filePath) => {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
};

const download = async (url, destPath, label) => {
  const fullPath = path.join(PUBLIC, destPath);
  ensureDir(fullPath);

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).size > 1024) {
    console.log(`  ⏭  已存在: ${destPath}`);
    return true;
  }

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) JiangnanAncientTowns/1.0",
        Accept: "*/*",
      },
      signal: AbortSignal.timeout(60_000),
    });

    if (!res.ok) {
      console.warn(`  ✗  ${label}: HTTP ${res.status} — ${url}`);
      return false;
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length < 512) {
      console.warn(`  ✗  ${label}: 文件过小 (${buffer.length}B)`);
      return false;
    }

    fs.writeFileSync(fullPath, buffer);
    console.log(`  ✓  ${label} → ${destPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
    return true;
  } catch (err) {
    console.warn(`  ✗  ${label}: ${err.message}`);
    return false;
  }
};

const scrapeOgImage = async ({ site, url, dest }) => {
  console.log(`\n🔍 爬取 ${site}: ${url}`);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; JiangnanBot/1.0)",
      },
      signal: AbortSignal.timeout(20_000),
    });
    const html = await res.text();

    const patterns = [
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
      /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
    ];

    let imageUrl = null;
    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match?.[1]) {
        imageUrl = match[1];
        break;
      }
    }

    if (!imageUrl) {
      const imgMatch = html.match(/<img[^>]+src=["']([^"']+(?:zhouzhuang|wuzhen|古镇|water)[^"']*)["']/i);
      imageUrl = imgMatch?.[1];
    }

    if (!imageUrl) {
      console.warn(`  ✗  未找到图片: ${site}`);
      return false;
    }

    if (imageUrl.startsWith("//")) imageUrl = `https:${imageUrl}`;
    if (imageUrl.startsWith("/")) {
      const base = new URL(url);
      imageUrl = `${base.origin}${imageUrl}`;
    }

    return download(imageUrl, dest, `${site} OG图`);
  } catch (err) {
    console.warn(`  ✗  爬取失败 ${site}: ${err.message}`);
    return false;
  }
};

const main = async () => {
  console.log("═══ 江南三大古镇 · 媒体资源下载 ═══\n");

  let ok = 0;
  let fail = 0;

  console.log("📷 下载图片 (Wikimedia Commons)...");
  for (const item of manifest.images) {
    const success = await download(item.url, item.dest, item.label);
    success ? ok++ : fail++;
  }

  console.log("\n🎬 下载视频 (Mixkit 免费素材)...");
  for (const item of manifest.videos) {
    const success = await download(item.url, item.dest, item.label);
    success ? ok++ : fail++;
  }

  if (manifest.scrapeTargets?.length) {
    console.log("\n🌐 爬取景区官网图片...");
    for (const target of manifest.scrapeTargets) {
      const success = await scrapeOgImage(target);
      success ? ok++ : fail++;
    }
  }

  const report = { ok, fail, time: new Date().toISOString() };
  fs.writeFileSync(
    path.join(PUBLIC, "media", "download-report.json"),
    JSON.stringify(report, null, 2),
  );

  console.log(`\n═══ 完成: ${ok} 成功, ${fail} 失败 ═══`);
  if (fail > 0) {
    console.log("提示: 失败的资源将自动使用本地 SVG 兜底图。");
  }
};

main();
