import { seedLocalCmsContent } from "../src/lib/admin/seed-cms";

const result = seedLocalCmsContent();
console.log("═══ 本地 CMS 种子写入 ═══");
console.log(`成功: ${result.success}`);
console.log(result.log.message);
console.log("数据已写入 data/cms-store.json");
