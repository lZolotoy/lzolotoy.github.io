# Nikita Horshcharuk – Portfolio

Static portfolio site for GitHub Pages. No build step and no dependencies: plain HTML, CSS and JavaScript.

**Live site:** https://lzolotoy.github.io

## Structure

```
index.html            page skeleton (rarely needs changes)
data/content.js       ALL CONTENT — edit this file
assets/css/style.css  design
assets/js/app.js      renders the page from data/content.js
images/               screenshots and covers
files/                CV files (PDF) for download
.nojekyll             tells GitHub Pages to serve files as they are
```

## Editing content

Everything lives in `data/content.js`. Open `index.html` in a browser to preview changes locally, then commit and push.

### Add a project

Copy the template from the comment above `projects: [` and paste it into the list. The order in the file is the order on the site. Only `title` is required; leave out any field you don't need.

### Add screenshots

1. Put files in a folder, e.g. `images/neofit/`.
2. Reference them in the project:

```js
cover: 'images/neofit/home.png',
gallery: [
  'images/neofit/workouts.png',
  { src: 'images/neofit/progress.png', caption: 'Progress screen' }
],
```

File names are case-sensitive on GitHub Pages: `Home.png` and `home.png` are different files. If a path is wrong, the site shows the placeholder drawing and logs the path in the browser console.

### Add a demo video

```js
demos: [{ label: 'Gameplay demo', url: 'https://drive.google.com/file/d/…/view' }]
```

Google Drive, YouTube and Vimeo links open in a player on the page. A Drive video must be shared as "Anyone with the link".

### Add a CV for download

Put the PDF in `files/` and add it to `profile.resumes`:

```js
resumes: [{ label: 'Download CV (PDF)', file: 'files/Nikita_Horshcharuk_CV.pdf' }]
```

### Add a new section (publications, certificates, achievements…)

Add an object to `sections` at the end of `data/content.js`. It appears on the page and in the top menu automatically.

```js
sections: [
  {
    id: 'publications',
    title: 'Publications',
    type: 'list',            // 'list', 'cards', 'timeline' or 'text'
    items: [
      { title: 'Thesis title', date: '2026', text: 'Conference, city', link: 'https://…', linkLabel: 'Read' }
    ]
  }
]
```

### Add a category

Add an entry to `categories` with a label and a colour, then use its key in a project's `category`. Filter buttons are created from the categories that projects actually use.

### Formatting inside text

`**bold**` and `[link text](https://example.com)` work in summaries, highlights and section texts.

## Publishing on GitHub Pages

1. The repository is named `lzolotoy.github.io` and is public.
2. Settings → Pages → Build and deployment → Deploy from a branch → `main`, `/ (root)`.
3. Every push to `main` updates the site within a few minutes.
