# Your portfolio: simple guide

## Put it online (once)

1. **GitHub.** Go to https://github.com/new, name the repository `portfolio-website`, leave everything else empty and create it.
2. **Send the files.** In a terminal opened in this folder, run these one at a time:

   ```
   git init -b main
   git config user.name "peezarro"
   git config user.email "peezarro@users.noreply.github.com"
   git add .
   git commit -m "Portfolio website"
   git remote add origin https://github.com/peezarro/portfolio-website.git
   git push -u origin main
   ```

   A GitHub sign-in window may open. Sign in there.
3. **Cloudflare Pages.** Sign in at https://dash.cloudflare.com (the free plan is enough). Open **Workers & Pages**, choose **Create application**, then follow the link at the bottom of the page to **Pages** and pick **Import an existing Git repository**. Choose `portfolio-website` and set:
   - Build command: `npm run build`
   - Build output directory: `dist`

   Press **Save and Deploy**. You get an address like `https://portfolio-website.pages.dev`.
4. **Forms.** Go to https://app.pagescms.org, sign in with GitHub and give it access to `portfolio-website` only.
5. In the forms, open **Site settings**, paste your new address into **Website address** and save. Search engines and link previews need it.

## Add a project

1. Open https://app.pagescms.org and choose `portfolio-website`.
2. Open **Projects** and press **Add a project**.
3. Fill in the title and category. Everything else is optional.
4. Upload the cover image. For video, paste the YouTube link.
5. If it also belongs in another section, tick it under **Also show in**.
6. Press **Save**. The site rebuilds itself, usually within a few minutes.

To edit or remove something, open it from the same list.

## Add a certificate

Open **Certificates**, press **Add a certificate**, upload the image or PDF, and choose its fields. It appears on the certificates page and in each matching section.

## Good to know

- Items called "Demo" are placeholders. They hide themselves once you add real work in the same category.
- Images can be large (up to 15 MB). The site shrinks them for you. Use JPG, PNG, WebP or GIF, not HEIC.
- Lower **Order** numbers come first. **Feature it large** gives a project the big layout.
- If something is missing after you save, check that it has a title and a category.

## Links you can share

| Page | Address ending |
| --- | --- |
| Studio | `/studio/` |
| Motion, graphic, brand, video | `/studio/motion/` `/studio/graphic/` `/studio/brand/` `/studio/video/` |
| Data & AI | `/data/` |
| Analytics, automation, AI engineering | `/data/analytics/` `/data/automation/` `/data/ai-engineering/` |
| Pharmacy | `/pharmacy/` |
| Pharmacovigilance | `/pharmacy/pharmacovigilance/` |
| Certificates, or one field | `/certificates/` `/certificates/#cms` |
| One project | `/projects/volt-option/` |

## For editing the design

- `content/` your words, `media/` your images and PDFs
- `assets/css/colors.css` every page colour
- `templates.mjs` page layouts, `build.mjs` turns everything into `dist/`
- `npm install` once, then `npm run preview` shows the site at http://localhost:4180
