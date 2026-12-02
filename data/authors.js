// Builds the list of unique article authors at build time, so author
// archive pages (author.njk) always stay in sync with whatever names
// appear in content/articles/*.md — no manual list to maintain.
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
    if (!data.author) return;
    if (!byName.has(data.author)) {
      byName.set(data.author, {
        name: data.author,
        slug: slugify(data.author),
        bio: data.authorBio || "",
      });
    }
  });

  return Array.from(byName.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
};
