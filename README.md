# The Devi Energy — website

Static website for The Devi Energy (spell casting, energy rituals and tarot readings). It needs no build step, framework or server code. Every file can be hosted as it is.

## Structure

```
index.html          Desktop layout (1100px and wider)
tablet.html         Tablet layout (641–1099px)
mobile.html         Phone layout (640px and narrower)
assets/
  img/              Paintings and artwork used on the page
  audio/            Background sitar loop (plays only when the visitor taps the sound button)
  css/fixes.css     Small shared CSS fix
  js/dc-runtime.js  Tiny renderer that fills the page template from each page's logic
  js/morphdom.min.js  DOM-diffing library (MIT licence, see morphdom.LICENSE.txt)
```

Each HTML page is self-contained:
- **Styles** are in the `<style>` block in `<head>` and in inline `style` attributes.
- **Markup** is in `<template id="tpl">`. `{{name}}` placeholders and `<sc-if>` blocks are filled in from `renderVals()`.
- **Logic** is in the first inline `<script>`, the `Component` class. It holds state, INR/USD prices, the carousels, the popups and the music.

Each page starts with a small script that sends the visitor to the layout that fits their screen width. It also switches layouts when the window is resized.

## Run locally

Open the folder through a local web server, not by double-clicking the file, because the background music is loaded with `fetch`:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

Upload the whole folder to any static host:
- **GitHub Pages:** push the repository, then go to Settings → Pages and choose the branch and the root folder.
- **Netlify or Vercel:** drag the folder in, or connect the repository. No build command is needed and the publish directory is the root.

## Common edits

- **WhatsApp number:** search for `wa.me/919399021722` in all three HTML files.
- **Prices:** the `PR` map in each page's script holds the INR and USD values. The cards show them through `{{cur.pNNNN}}` placeholders.
- **Quotes:** the `QUOTES` and `THOUGHTS` arrays in each page's script.
- **Layouts:** the three pages are separate copies. Make a content change in all three files.

## Before going live

- **Music licence:** `assets/audio/sitar-loop.m4a` is a cut of "Sitar For A Focused Mind" by Shanti Instrumentals. Confirm you have the right to use it on a public site, or replace it with a licensed track using the same file name.
- **Fonts:** EB Garamond, DM Sans and Tiro Devanagari Hindi load from Google Fonts.
