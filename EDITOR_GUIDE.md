# The Determinant — Editor Guide

Welcome to the editorial team! This guide explains how to publish articles and update the magazine using **Pages CMS** — no coding required.

---

## Getting Started

1. Go to [pagescms.org](https://pagescms.org) and sign in with your **GitHub account**.
2. Open the **EcoSGP / the-determinant** repository.
3. You'll see three sections in the sidebar: **Articles**, **Team Members**, and **Magazine Settings**.

---

## Publishing an Article

### Step 1 — Create a new article

1. Click **Articles** → **New Article**.
2. Fill in the fields (see field reference below).
3. Set **Published** to **ON** when the article is ready to go live. Leave it **OFF** to save as a draft.

### Step 2 — Upload a cover image (optional)

1. In the **Cover Image** field, click **Upload**.
2. Choose a JPG or PNG from your computer (landscape orientation works best — 1200 × 675 px or similar 16:9 ratio).
3. Add a caption in **Image Credit** (e.g. *Photo: Alice Ng*).

If you leave Cover Image blank, the site will use the magazine's default image (set in Magazine Settings).

### Step 3 — Write the article body

The **Article Body** field is a rich-text editor. You can:
- Use the toolbar for headings, bold, italic, and links.
- Paste from Google Docs — formatting is preserved.
- Add pull quotes using `>` blockquote syntax.
- Insert photos anywhere in the text — see "Adding Photos in the Article Body" below.

### Step 4 — Save and publish

Click **Save**. If **Published** is ON, the article will appear on the site within a few minutes after the build finishes on Cloudflare Pages.

---

## Field Reference

| Field | Required | Notes |
|---|---|---|
| **Title** | Yes | Keep it under 80 characters for best display on cards |
| **Category** | Yes | Choose one from the dropdown — do not type a custom value |
| **Volume** | Yes | Use the current volume string, e.g. `Vol. 1 - Autumn 2026` |
| **Publication Date** | Yes | The date that appears on the article |
| **Author Name** | Yes | Full name as it should appear on the article |
| **Author Bio** | Yes | Short line, e.g. `MSc Global Health '28` |
| **Published** | Yes | Toggle ON to publish, OFF to save as draft |
| **Pin as Cover Story** | No | Turn ON to force this article as the homepage hero. Only one article should have this on at a time. |
| **Cover Image** | No | Landscape image, 16:9 ratio. Leave blank to use the default. |
| **Image Credit** | No | Photographer or source credit |
| **Excerpt** | Yes | 1–2 sentences shown on cards and in the article subtitle. Keep it under 200 characters. |
| **Read Time** | No | Estimated minutes, e.g. `4` |
| **Read Next — Hand-picked** | No | See "Choosing Your Own 'Read Next' Articles" below |
| **Sources** | No | See "Adding Sources / Citations" below |
| **Article Body** | Yes | The full article text |

---

## Adding Sources / Citations

If your article cites sources, you can list them in the **Sources** field and they'll appear as a numbered "References" list at the end of the article, formatted in APA style automatically — you don't need to format the citation yourself.

1. Click **Add Source** (you can add as many as you need).
2. Fill in:
   - **Author(s)** — in APA order, e.g. `Andersson, E., & Berg, S.` or an organization name like `World Health Organization`
   - **Year** — e.g. `2026`, or `n.d.` if there's no date
   - **Title** — the title of the article, report or page you're citing
   - **Publication / Website / Journal name**
   - **Link** — optional, but recommended so readers can check the source
3. The site builds the citation from these fields in the order: Author(s) (Year). Title. *Publication*. Link.
4. Sources are optional — articles without any just won't show a References section.

---

## Choosing Your Own "Read Next" Articles

Every article page has a "Read next" box in the sidebar suggesting a few other articles to read. By default, the site picks these automatically — it looks for articles that share topics or a category with the one being read, and fills in with recent articles if needed. Most of the time, you don't need to touch this.

Occasionally you'll want to hand-pick what shows there instead — for example, to pair a news piece with a related op-ed, or to cross-promote a specific series. That's what the **Read Next — Hand-picked** field is for.

1. Open the article whose "Read next" box you want to control.
2. Find the **Read Next — Hand-picked** field (near Read Time, before Sources).
3. Add one entry per article you want to feature, typing its **filename** — not its title. The filename is the short, dashed version of the title used in its URL.
   - To find it: open the article you want to link to, look at its web address once published (e.g. `thedeterminant.se/articles/antibiotic-resistance-nordic/`), and use the part between `/articles/` and the final `/` — here, `antibiotic-resistance-nordic`.
   - Alternatively, ask the web editor to look it up for you.
4. List them in the order you want them to appear (up to 4 is sensible — more than that will just show the same number of slots and crowd the box).
5. Save. The sidebar will show exactly the articles you listed, in that order — it will not mix in any automatic picks.
6. To go back to automatic picks, delete everything from this field and save.

**Tips:**
- A typo in a filename (or linking to an article that's unpublished) just means that one pick is silently skipped — double-check the slug if an article you picked isn't showing up.
- This only affects the sidebar of the article you're editing. If you want two articles to link to each other, you'll need to set this field on both.

---

## Adding Photos in the Article Body

Besides the single Cover Image, you can add as many extra photos as you like directly inside the article text — useful for event coverage, photo essays, or just breaking up a long article.

1. While editing **Article Body**, place your cursor where you want the photo to go.
2. Open the **Insert Snippet** menu in the toolbar and choose one of:
   - **Photo — full width**: a large photo spanning the full width of the article.
   - **Photo — aligned left**: a smaller photo with the text wrapping around its right side.
   - **Photo — aligned right**: a smaller photo with the text wrapping around its left side.
3. The snippet inserts a placeholder image. Click it and use **Upload** to replace it with your own photo, the same way you upload the Cover Image.
4. Replace "Describe the photo" with a short description (for accessibility — readers using screen readers will hear this).
5. Replace "Optional caption" with a credit or caption, or delete that line entirely if you don't want one.

**Tips:**
- Use left/right-aligned photos for portraits or vertical photos — they look best next to a paragraph or two of text.
- Use full-width for landscape photos, group photos, or anything you want to feature prominently.
- Don't place a left- and right-aligned photo too close together, or the wrapped text between them can look cramped — leave at least a paragraph or two of text between them.

---

## Saving a Draft

Set **Published** to **OFF** before saving. The article will not appear on the site. You can come back later, turn **Published** ON, and save again to publish it.

---

## Editing an Existing Article

1. Click **Articles** in the sidebar.
2. Find the article by title (the list is sorted by date, newest first).
3. Click the article to open it.
4. Make your changes and click **Save**.

---

## Updating Team Members

1. Click **Team Members** in the sidebar.
2. Click an existing member to edit, or **Add Member** to add a new one.
3. Fields: **Full Name**, **Role/Title**, **Programme & Year**, **Photo**, **Short Bio**, **Display Order** (1 = appears first).
4. Click **Save**.

---

## Magazine Settings

Click **Magazine Settings** to update:

- **Tagline** — the line under the masthead
- **Utility Bar Text** — the small text at the very top of every page
- **Issue Subtitle** — displayed next to the volume number
- **Editorial Note** — appears on the homepage
- **Default Cover Image** — fallback image for articles without a cover photo
- **Subscribe Form URL** — if you set up a Mailchimp or similar form, paste the link here

---

## Categories

The five article categories are fixed. Always choose from this list:

- **News & Policy**
- **Research & Data**
- **Global Perspectives**
- **Career & Alumni**
- **Campus Life**
- **Op-Ed**

If you think a new category is needed, contact the web editor — it requires a code change.

---

## Image Guidelines

- **Format**: JPG or PNG
- **Cover images**: 1200 × 675 px (16:9) recommended
- **Team photos**: Square crop, at least 400 × 400 px
- **File size**: Keep under 2 MB per image for fast loading
- **Consent**: Make sure you have permission to publish photos of people

---

## Frequently Asked Questions

**How long does publishing take?**
After you save a published article, Cloudflare Pages runs a build that takes about 1–2 minutes. The live site will update automatically.

**I saved an article but it's not showing up.**
Check that **Published** is set to ON, not OFF. Also wait 2–3 minutes for the build to finish.

**Can I delete an article?**
Yes — open the article in Pages CMS and click the delete icon. This permanently removes it from the site. Consider unpublishing (setting Published to OFF) instead if you might need it later.

**Can two people edit at the same time?**
Avoid editing the same article simultaneously. Changes are saved to GitHub and the second save may overwrite the first.

**Where are images stored?**
Images you upload go into the `public/images` folder in the GitHub repository and are served from the site at `/images/[filename]`.

---

## Previewing an Article Before It Goes Live

Pages CMS doesn't have a one-click "preview" button — when you click Save with **Published** ON, the change is committed to GitHub and goes live on the real site within a couple of minutes. For most day-to-day edits, that's fine: if something looks wrong once it's live, just fix it and save again, or toggle Published back to OFF to pull it down.

For something you really want to check privately first (a long or sensitive piece, lots of photos to review, a second person proofreading before anyone else sees it), the underlying tools *do* support a private-preview workflow — but it uses **git branches**, which is a developer concept, and doing it requires a few steps outside Pages CMS itself. Here's how it works, so a technical collaborator (or a future web editor comfortable with GitHub) can set it up:

**The idea:** Cloudflare Pages (which hosts this site) automatically builds a separate, private preview website for any branch other than `main` — with its own `*.pages.dev` web address that isn't linked from the real site or indexed by search engines. `main` is what's "live" at thedeterminant.se. So writing to a different branch instead of `main` gives you a private preview, automatically, with no extra setup on the Cloudflare side.

**What this means in practice:**
1. Someone comfortable with GitHub creates a new branch off `main` (e.g. `git checkout -b draft-review`) and pushes it to GitHub.
2. Cloudflare Pages detects the new branch and builds a preview automatically — the web editor can find its `*.pages.dev` link in the **Cloudflare Pages dashboard → your project → Deployments** (it's listed next to the branch name).
3. Draft content gets committed to that branch instead of `main` — either by editing files directly in GitHub/locally, or by pointing Pages CMS at that branch if it supports adding the same repository again with a different branch selected (this is the one piece we haven't personally tested end-to-end — confirm it works before relying on it for a real deadline).
4. Once the draft is approved, merging that branch into `main` on GitHub (a button on the Pull Request page) publishes it to the real site within a couple of minutes, same as any other change.

**Our honest recommendation:** because step 3 needs confirming, and because this whole workflow assumes comfort with GitHub branches, it's probably more trouble than it's worth for routine articles — the ordinary "save with Published OFF, then flip it ON when ready" flow already covers most needs, just without a shareable preview link. Reach for the branch approach only for the rare high-stakes piece, and loop in whoever manages the Cloudflare Pages account to confirm the Pages-CMS-to-branch step before you depend on it.

---

## Need Help?

Contact the web editor or open an issue in the GitHub repository.
