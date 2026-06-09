/**
 * 生成本地时段 SVG 图片（不依赖外网，确保媒体资源始终可用）
 * 用法: node scripts/generate-local-media.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "..", "public", "media", "images");

const palettes = {
  morning: { sky: ["#b8d8e8", "#e8f4f8"], water: "#5a9a9a", accent: "#a8c8c8", text: "#2a4a4a" },
  noon: { sky: ["#87CEEB", "#f0e8c8"], water: "#4a8a8a", accent: "#d4a84b", text: "#4a2818" },
  evening: { sky: ["#e8a060", "#f8d8a8"], water: "#6a5a4a", accent: "#c9924a", text: "#3a2218" },
  night: { sky: ["#1a2332", "#2a3a52"], water: "#1a3535", accent: "#f5c842", text: "#e8edf5" },
};

const makeHeroSvg = (title, period, townHue = 0) => {
  const p = palettes[period];
  const id = `g${title}${period}`.replace(/\W/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${p.sky[0]}"/><stop offset="100%" stop-color="${p.sky[1]}"/>
  </linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#${id})"/>
  <path d="M0 620 Q480 560 960 620 T1920 620 V1080 H0Z" fill="${p.water}" opacity="0.7"/>
  <rect x="${300 + townHue}" y="340" width="120" height="160" fill="#2a2a2a" opacity="0.2"/>
  <polygon points="${300 + townHue},340 ${360 + townHue},270 ${420 + townHue},340" fill="#1a1a1a" opacity="0.25"/>
  <rect x="${700 + townHue}" y="300" width="160" height="200" fill="#2a2a2a" opacity="0.18"/>
  <rect x="${1100 + townHue}" y="320" width="130" height="170" fill="#2a2a2a" opacity="0.2"/>
  ${period === "night" ? '<circle cx="1550" cy="150" r="50" fill="#f5e6c8" opacity="0.85"/><circle cx="400" cy="560" r="4" fill="#f5c842"/><circle cx="700" cy="550" r="3" fill="#f5c842"/>' : ""}
  ${period === "morning" ? '<ellipse cx="960" cy="200" rx="300" ry="80" fill="white" opacity="0.15"/>' : ""}
  <text x="960" y="900" text-anchor="middle" font-family="serif" font-size="48" fill="${p.text}" opacity="0.35" letter-spacing="16">${title}</text>
</svg>`;
};

const makeSpotSvg = (label, period) => {
  const p = palettes[period] ?? palettes.noon;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  <rect width="800" height="600" fill="${p.sky[1]}"/>
  <path d="M0 400 Q200 360 400 400 T800 400 V600 H0Z" fill="${p.water}" opacity="0.5"/>
  <rect x="250" y="220" width="100" height="130" fill="#3a3a3a" opacity="0.2"/>
  <polygon points="250,220 300,160 350,220" fill="#2a2a2a" opacity="0.25"/>
  <text x="400" y="500" text-anchor="middle" font-family="serif" font-size="22" fill="${p.text}" opacity="0.5" letter-spacing="6">${label}</text>
</svg>`;
};

const dirs = {
  "home": ["morning", "noon", "evening", "night"],
  "zhouzhuang": ["morning", "noon", "evening", "night"],
  "wuzhen": ["morning", "noon", "evening", "night"],
  "hexia": ["morning", "noon", "evening", "night"],
};

const titles = { home: "江南三大古镇", zhouzhuang: "周庄", wuzhen: "乌镇", hexia: "河下古镇" };
const hues = { home: 0, zhouzhuang: 20, wuzhen: 40, hexia: 60 };

let count = 0;
for (const [dir, periods] of Object.entries(dirs)) {
  for (const period of periods) {
    const filePath = path.join(PUBLIC, dir, `${period}.svg`);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, makeHeroSvg(titles[dir], period, hues[dir]));
    count++;
  }
}

const spots = ["bridge", "ancient-house", "night-scene", "museum", "water-canal"];
const spotLabels = { bridge: "双桥", "ancient-house": "古宅", "night-scene": "夜景", museum: "博物馆", "water-canal": "水巷" };
const spotPeriods = { bridge: "noon", "ancient-house": "noon", "night-scene": "night", museum: "morning", "water-canal": "evening" };

for (const spot of spots) {
  const filePath = path.join(PUBLIC, "spots", `${spot}.svg`);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, makeSpotSvg(spotLabels[spot], spotPeriods[spot]));
  count++;
}

console.log(`✓ 已生成 ${count} 个本地 SVG 媒体文件 → public/media/images/`);
