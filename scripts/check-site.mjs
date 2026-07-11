import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = path.resolve("docs");
const htmlFiles = fs.readdirSync(root).filter((name) => name.endsWith(".html")).sort();
const errors = [];

function report(file, message) {
  errors.push(`${file}: ${message}`);
}

for (const name of htmlFiles) {
  const file = path.join(root, name);
  const html = fs.readFileSync(file, "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  const h1Count = (html.match(/<h1\b/g) || []).length;

  if (!html.startsWith("<!DOCTYPE html>")) report(name, "DOCTYPEがありません");
  if (!html.includes('<html lang="ja">')) report(name, "lang=jaがありません");
  if (!html.includes('name="description"')) report(name, "descriptionがありません");
  if (!html.includes('name="viewport"')) report(name, "viewportがありません");
  if (!html.includes('rel="canonical"') && name !== "404.html") report(name, "canonical URLがありません");
  if (!html.includes('href="#main-content"')) report(name, "本文スキップリンクがありません");
  if (!html.includes('<main id="main-content"')) report(name, "main-contentがありません");
  if (h1Count !== 1) report(name, `h1が${h1Count}個あります`);
  if (duplicateIds.length) report(name, `重複ID: ${duplicateIds.join(", ")}`);
  if (name !== "404.html" && !html.includes("learning-nav:start")) report(name, "学習ナビゲーションがありません");
  if (name !== "404.html" && !html.includes('src="site.js"')) report(name, "共通学習スクリプトがありません");

  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const [target, fragment] = href.split("#");
    const targetPath = path.resolve(path.dirname(file), target);
    if (!fs.existsSync(targetPath)) {
      report(name, `リンク先がありません: ${href}`);
      continue;
    }
    if (fragment) {
      const targetHtml = fs.readFileSync(targetPath, "utf8");
      if (!targetHtml.includes(`id="${fragment}"`)) report(name, `リンク先IDがありません: ${href}`);
    }
  }
}

const siteScript = fs.readFileSync(path.join(root, "site.js"), "utf8");
const coursePaths = [...siteScript.matchAll(/path: "([^"]+\.html)"/g)].map((match) => match[1]);
if (coursePaths.length !== 32) report("site.js", `教材カタログが${coursePaths.length}件です（期待値32）`);
for (const coursePath of coursePaths) {
  if (!fs.existsSync(path.join(root, coursePath))) report("site.js", `教材がありません: ${coursePath}`);
}

const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const sitemapCount = (sitemap.match(/<url>/g) || []).length;
if (sitemapCount !== 33) report("sitemap.xml", `URLが${sitemapCount}件です（期待値33）`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`site check passed: ${htmlFiles.length} HTML files, ${coursePaths.length} learning materials`);
