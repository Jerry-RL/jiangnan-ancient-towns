import { runRichContentScrape } from "../src/lib/admin/wikipedia";

const main = async () => {
  console.log("═══ 江南三大古镇 · 百科图文爬取 ═══\n");
  const result = await runRichContentScrape();
  console.log(`成功: ${result.success}, 失败: ${result.failed}`);
  console.log(result.log.message);
  console.log("\n数据已写入 data/cms-store.json");
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
