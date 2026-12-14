module.exports = function (eleventyConfig) {
  // ── Passthrough copies ────────────────────────────────────────────────────
  eleventyConfig.addPassthroughCopy("styles.css");
  eleventyConfig.addPassthroughCopy({ "public/images": "images" });
  eleventyConfig.addPassthroughCopy({ "public/favicon.ico": "favicon.ico" });

  // ── Filters ───────────────────────────────────────────────────────────────

  // Filter to published articles only
  eleventyConfig.addFilter("publishedOnly", (arr) =>
    arr.filter((a) => a.data.published !== false)
  );

  // Sort array of collection items by date descending
  eleventyConfig.addFilter("sortByDate", (arr) =>
    [...arr].sort(
      (a, b) => new Date(b.data.date) - new Date(a.data.date)
    )
  );

  // Filter by category
  eleventyConfig.addFilter("byCategory", (arr, cat) =>
    arr.filter((a) => a.data.category === cat)
  );

  // Filter by author name
  eleventyConfig.addFilter("byAuthor", (arr, authorName) =>
    arr.filter((a) => a.data.author === authorName)
  );

  // Filter by volume/issue (exact match against the article's own "volume"
  // field, e.g. "Vol. 1 - Autumn 2026") — used by the homepage to only show
  // the current issue's articles in each category section.
  eleventyConfig.addFilter("byVolume", (arr, vol) =>
    arr.filter((a) => a.data.volume === vol)
  );

  // Turn an author's name into the same slug used for /author/{slug}/
  // (keep in sync with slugify() in data/authors.js)
  eleventyConfig.addFilter("authorSlug", (name) => {
    if (!name) return "";
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  });

  // Exclude a specific url from an array
  eleventyConfig.addFilter("excludeUrl", (arr, url) =>
    arr.filter((a) => a.url !== url)
  );

  // Filter by topic — matches if the topic is anywhere in the article's topics list
  // (called "topics" rather than "tags" because Eleventy itself reserves
  // "tags" for its own collection system, which this site already uses —
  // see content/articles/articles.11tydata.js)
  eleventyConfig.addFilter("byTopic", (arr, topicName) =>
    arr.filter((a) => Array.isArray(a.data.topics) && a.data.topics.includes(topicName))
  );

  // Filter to articles that share at least one topic with the given list of topics.
  // Used for "related articles" — articles with more topics in common are
  // more relevant, so this also sorts matches by number of shared topics (most first).
  eleventyConfig.addFilter("byAnyTopic", (arr, topics) => {
    if (!Array.isArray(topics) || topics.length === 0) return [];
    const scored = arr
      .map((a) => {
        const aTopics = Array.isArray(a.data.topics) ? a.data.topics : [];
        const shared = aTopics.filter((t) => topics.includes(t)).length;
        return { item: a, shared };
      })
      .filter((x) => x.shared > 0);
    scored.sort((a, b) => b.shared - a.shared);
    return scored.map((x) => x.item);
  });

  // Turn a topic's name into the same slug used for /topic/{slug}/
  // (keep in sync with slugify() in data/allTopics.js)
  eleventyConfig.addFilter("topicSlug", (name) => {
    if (!name) return "";
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  });

  // Return first item that has coverStory: true, else first item
  eleventyConfig.addFilter("coverStory", (arr) => {
    const pinned = arr.find((a) => a.data.coverStory === true);
    return pinned || arr[0];
  });

  // Human-readable date  e.g. "November 17, 2026"
  eleventyConfig.addFilter("dateDisplay", (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  // ISO date string for <time datetime="">
  eleventyConfig.addFilter("dateISO", (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toISOString().slice(0, 10);
  });

  // Group collection items by their data.volume field;
  // returns an object { volLabel: [articles] } sorted newest-first per group
  eleventyConfig.addFilter("groupByVolume", (arr) => {
    const groups = {};
    arr.forEach((a) => {
      const vol = a.data.volume || "Unknown";
      if (!groups[vol]) groups[vol] = [];
      groups[vol].push(a);
    });
    Object.values(groups).forEach((g) =>
      g.sort((a, b) => new Date(b.data.date) - new Date(a.data.date))
    );
    return groups;
  });

  // Limit an array to n items
  eleventyConfig.addFilter("limit", (arr, n) => arr.slice(0, n));

  // JSON-stringify a single value (used to safely embed strings inside
  // hand-written JSON templates, e.g. search-index.njk)
  eleventyConfig.addFilter("jsonStringify", (val) => JSON.stringify(val));

  // Splits a site title into two lines at its last space, for the masthead
  // heading (e.g. "The Determinant" -> "The<br>Determinant"). A title with
  // no space is returned as-is on a single line.
  eleventyConfig.addFilter("splitLastWord", (str) => {
    if (!str) return "";
    const i = str.lastIndexOf(" ");
    if (i === -1) return str;
    return str.slice(0, i) + "<br>" + str.slice(i + 1);
  });

  // ── Config ────────────────────────────────────────────────────────────────
  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "data",
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
