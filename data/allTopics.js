// Builds the list of unique topics actually in use at build time, so topic
// archive pages (topic.njk) always stay in sync with whatever topics appear
// in content/articles/*.md — no manual list to maintain.
//
// Note: the article field and this page are called "topics" (not "tags")
// because Eleventy itself reserves the word "tags" for its own collection
// system — this site already uses that mechanism elsewhere (see
// content/articles/articles.11tydata.js). Using "tags" for this feature
// would silently merge with Eleventy's own tags and produce wrong data.
// "Topics" is shown to readers and editors as "#hashtags" — the rename is
// internal only.
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

function slugify(name) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

module.exports = () => {
  const articlesDir = path.join(__dirname, "..", "content", "articles");
  if (!fs.existsSync(articlesDir)) return [];

  const files = fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".md"));

  const byName = new Map();
  files.forEach((file) => {
    const raw = fs.readFileSync(path.join(articlesDir, file), "utf-8");
    const { data } = matter(raw);
    if (data.published === false) return;
    if (!data.topics || !Array.isArray(data.topics)) return;
    data.topics.forEach((topic) => {
      if (!topic) return;
      if (!byName.has(topic)) {
        byName.set(topic, { name: topic, slug: slugify(topic) });
      }
    });
  });

  return Array.from(byName.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
};
