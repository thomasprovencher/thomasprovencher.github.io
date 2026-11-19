# Thomas Provencher – Portfolio

A static site (plain HTML, CSS and JS) that shows the portfolio PDF as scrollable two-page spreads.

```
index.html   the page: nav + 18 spreads, with alt text for every page
style.css    layout and styling
script.js    nav highlighting + left/right arrow keys
images/      page-02.webp … page-37.webp (one file per PDF page)
```

## Put it online with GitHub Pages

1. Create a new repository on GitHub (e.g. `portfolio`) and upload everything in this folder.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/portfolio/`.
   (Name the repository `<your-username>.github.io` to get `https://<your-username>.github.io/` instead.)

To preview locally, open `index.html` in a browser.

## How it works

- The PDF pages are full-page images with the text baked in, so the site displays those images as-is.
  Each page has French alt text (including the text that appears on it) for screen readers and search engines.
- On desktop, a spread is sized to fit the screen height and scrolling snaps from spread to spread.
- On phones, each spread is a row you swipe sideways, page by page.

## Changing the pages

The images were exported from the PDF at 200 dpi and converted to WebP (about 300 KB each).
To re-export from an updated PDF (needs `poppler-utils` and Python with Pillow):

```bash
pdftoppm -jpeg -r 200 portfolio.pdf page
python3 -c "
from PIL import Image
for n in range(2, 38):
    Image.open(f'page-{n:02d}.jpg').resize((1500, 1941)).save(f'images/page-{n:02d}.webp', quality=80)
"
```

Page 1 of the PDF is blank, so it is not used. If the page count changes, add or remove
`<section class="spread">` blocks in `index.html`: each one holds a left and a right page.
