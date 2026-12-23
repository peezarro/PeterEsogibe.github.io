# Your portfolio: simple guide

## How it is published

- The site lives at https://peezarro.github.io/PeterEsogibe.github.io/
- The files are in the GitHub repository `peezarro/PeterEsogibe.github.io`, on the `main` branch.
- Every change to `main` rebuilds the site by itself. Progress shows under **Actions** in the repository.
- This needs one setting: in the repository, **Settings**, **Pages**, **Source** set to **GitHub Actions**.

## Connect the forms (once)

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Give it access to `PeterEsogibe.github.io` only.
3. Open the project and make sure the branch is `main`.

## Add a project

1. Open https://app.pagescms.org and choose `PeterEsogibe.github.io`.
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
