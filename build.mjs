import { cp, mkdir, rm } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";

const projectRoot = process.cwd();
const outputDir = resolve(projectRoot, "dist");

if (dirname(outputDir) !== projectRoot || basename(outputDir) !== "dist") {
  throw new Error("拒绝清理非项目 dist 目录");
}

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

for (const entry of ["index.html", "styles.css", "app.js", "assets"]) {
  await cp(join(projectRoot, entry), join(outputDir, entry), { recursive: true });
}

console.log("生产构建完成：dist/");
