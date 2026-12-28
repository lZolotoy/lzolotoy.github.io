# Nikita Horshcharuk – Portfolio

3D portfolio for GitHub Pages. The monitor in the room shows several worlds (Games, Software, Mobile); pick one and the camera dives into the screen and flies over the islands of that world, one island per project. Smaller icons on the same screen open Skills, About and Contact. Built with Three.js; all models and all sounds are made in code.

**Live site:** https://lzolotoy.github.io

## Structure

```
index.html            3D site
classic.html          simple version of the same content, without 3D
data/content.js       ALL CONTENT — edit this file (feeds both versions)
assets/js/world.js    built 3D site (do not edit by hand)
assets/css/world.css  design of the 3D site
assets/js/app.js, assets/css/style.css   simple version
assets/fonts/         Tektur and Onest (SIL Open Font License)
src/                  source code of the 3D world
  main.js             page, routes, links, menu
  world.js, room.js   scene, camera, room with the monitor
  islands.js          one builder per island
  themes.js, sky.js, decor.js   sky, horizon and flying details of every world
  sound.js            background tracks and effects (Web Audio)
images/, files/       screenshots; CV files (PDF) for download
```

## Editing content

Everything lives in `data/content.js`. Open `index.html` in a browser to preview changes locally, then commit and push.

### Add a project

Copy the template from the comment above `projects: [` and paste it into the list. The order in the file is the order on the site. Only `title` is required; leave out any field you don't need.

A new project gets its own island automatically, chosen by category. Set `world` to pick another one: `web`, `desktop`, `mobile`, `backend` or `game`. The hand-made islands are `tower`, `towerApp`, `battle`, `cinema`, `hardware`, `platformer` and `gym`.

Set `sphere` to choose the world: `sphere: 'games'`, or several: `sphere: ['software', 'mobile']`. The project appears in every listed world and in the deck of each; the **Projects** island (`/#projects`) shows it once, and `/#project-id` opens the first world of the list. Without `sphere` the world is chosen by category. A misspelled world is reported in the browser console.

For a project in several worlds `focus` can change its look in one of them: `focus: { mobile: { world: 'towerApp', demo: 'Mobile app', tech: ['Flutter', 'Dart'] } }` puts another island there and highlights that demo button and those technologies. The texts stay the same.

### Add a world

Add one line to `spheres` in `data/content.js` and use its `id` in the `sphere` field of projects. No build is needed.

```js
{ id: 'fullstack', title: 'Full-stack', color: '#C2410C', icon: 'web' }
```

The icon on the monitor, the menu item, the route, the link `/#fullstack` and the exit at the end of the other worlds appear automatically. `theme` sets the sky and the background sound: `arcade`, `circuit`, `breeze`, `polar` or `sunset`; without it the site takes a free one. `order` lists the ids of projects that go first. A world without projects is hidden.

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

### Show statistics instead of a link

For a project with private code add `stats` and leave out `links`. With both fields the card shows both; with only `links` it looks as before.

```js
stats: {
  items: [{ value: '245', label: 'commits' }, { value: '92', label: 'active days' }],
  note: 'Source code is private.'
}
```

The numbers are plain text, so update them by hand. Up to four fit in one row. Everything in `data/content.js` is public.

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

## Changing the 3D world

Only needed when you edit files in `src/`. Content changes do not need a build.

```
npm install
npm run build
```

## Sound

Off by default; the button in the header turns it on and the choice is kept in the browser. Every sound is synthesised in `src/sound.js`: there are no audio files and nothing to credit.

## Publishing on GitHub Pages

1. The repository is named `lzolotoy.github.io` and is public.
2. Settings → Pages → Build and deployment → Deploy from a branch → `main`, `/ (root)`.
3. Every push to `main` updates the site within a few minutes.
