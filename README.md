# Andronex Comics

A responsive, static comic-studio website with a catalogue, comic details, chapter navigation, image-page reader, and PDF reader. It is designed to work on GitHub Pages and can be edited from a phone.

## Preview locally
Open `index.html` in a browser. For best results, use a simple local web server or deploy to GitHub Pages.

## Publish on GitHub Pages
1. Create a GitHub repository named `andronex-comics`.
2. Upload **all contents** of this folder to the repository root (so `index.html` is at the root, not inside another nested folder).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/andronex-comics/`.

## Add your real comic

### Add a PDF chapter
1. Put the PDF in `assets/pdfs/`, for example `brothers-revenge-chapter-01.pdf`.
2. In `comics.js`, set the chapter's `pdf` property to that exact relative path.
3. Open the comic, choose **PDF** in the reader toolbar.

### Add page-by-page images
1. Put page images in `assets/comics/brothers-revenge/chapter-01/`.
2. Use simple names such as `page-001.jpg`, `page-002.jpg`, etc.
3. In `comics.js`, add them to the chapter's `pages` array:
   ```js
   pages: [
     "assets/comics/brothers-revenge/chapter-01/page-001.jpg",
     "assets/comics/brothers-revenge/chapter-01/page-002.jpg"
   ]
   ```
4. Choose **Pages** in the reader. Images are shown in vertical reading order.

## Add another comic
Copy the object in `window.COMICS` inside `comics.js`, give it a unique `id`, and add its chapters. Every image/PDF path must match the uploaded filename exactly, including capitalization.

## Important notes
- This first version is a static publishing site. It does not include user accounts, comments, likes, creator uploads, or an admin dashboard.
- GitHub Pages serves public files. Do not upload private or unreleased files unless you intend them to be publicly accessible.
- Large PDFs may load slowly on mobile. Compress them and use optimized JPG/WebP page images for a smoother image-reader experience.
- The hero artwork and cover art are CSS placeholders. Replace them with your own licensed/original cover artwork by setting `coverImage` to a relative image path.
