# Aditya Mittal — Portfolio (Signal.OS theme)

A five-page personal portfolio site themed around mission-control telemetry. Each page has its own look and focus instead of cramming everything onto one long scroll, and the home page has a fun "tune the radio" widget for getting around alongside the regular menu.

## The five pages

- **Home** (`index.html`) — short intro, a quick-facts strip, and the "Tune In" radio dial for jumping to any other page.
- **About** (`about.html`) — who I am, plus a "Mission Log" timeline of how I got here.
- **Skills** (`skills.html`) — languages, tools, and AI-paired workflow. Click any skill to add it to the "Loadout" tray at the top; click again (or hit the × on the tray) to remove it. Hover or focus a skill for a plain-language explanation of what it is.
- **Projects** (`projects.html`) — UniMate and RecruitIQ, each shown full-size with their own accent color.
- **Contact** (`contact.html`) — email, LinkedIn, WhatsApp, and location, plus copy buttons.

Every page shares the same header and footer, so the menu at the top always works the same way no matter where you are.

## Previewing this in the chat vs. on your computer

This reply includes five **preview-*.html** files (`preview-home.html`, `preview-about.html`, etc.) — each one is a single, self-contained file with the styling and scripts built in, so you can open any one of them right away to see what that page looks like. Their menu links and the "Tune In" buttons point to the real page files (`about.html`, `skills.html`, ...), but clicking them **inside a chat preview won't go anywhere**, because a chat preview only ever loads the one file you opened, not the rest of the folder sitting next to it. That's a limitation of previewing a single file in isolation, not a bug in the site.

To click around the *real*, fully working site — menu, Tune In dial, Loadout tray, all of it — do either of these:

1. **Open it locally.** Download the whole folder, then double-click `index.html`. Your browser opens it from disk and every link between pages works immediately, no setup needed.
2. **Put it online** (see below) and click around the live link.

## Folder structure

```
portfolio/
├── index.html          Home — open this one first when running locally
├── about.html
├── skills.html
├── projects.html
├── contact.html
├── preview-home.html    Standalone preview of Home (for viewing in chat only)
├── preview-about.html   Standalone preview of About
├── preview-skills.html  Standalone preview of Skills
├── preview-projects.html  Standalone preview of Projects
├── preview-contact.html   Standalone preview of Contact
├── css/
│   └── style.css       All styling — shared by all five real pages
├── js/
│   └── main.js          All interactivity — boot sequence, clock, the
│                         Tune In dial, the Loadout tray, copy buttons, etc.
└── README.md             This file
```

**If you want to edit anything, edit the five real page files plus `style.css` / `main.js` — not the `preview-*.html` files.** Those are just flattened snapshots for quick viewing and won't update automatically if you change the originals.

## Putting it live on the internet (free)

Any of these work well for a static site like this one:

**Netlify (drag-and-drop, fastest)**
1. Go to https://app.netlify.com/drop
2. Drag the whole `portfolio` folder onto the page (the one containing `index.html`, `css`, and `js` — you can leave the `preview-*.html` files in there too, they won't cause any problems, or delete them first if you'd rather keep things tidy).
3. You'll get a live URL in a few seconds.

**Vercel**
1. Push this folder to a GitHub repository.
2. Import that repository at https://vercel.com and deploy — no build settings needed, it's plain HTML/CSS/JS.

**GitHub Pages**
1. Push this folder's contents to a GitHub repository.
2. In the repository, go to Settings → Pages, set the source to your main branch, and save.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Updating content later

- **Contact details**: in `contact.html`, search for the email, LinkedIn, and WhatsApp links near the top of the `<section class="contact">` block. The WhatsApp link uses the format `https://wa.me/<countrycode><number>` with no spaces or symbols.
- **Projects**: each one lives in its own `<article class="project ...">` block in `projects.html` — copy one and edit it if you add a third project later.
- **Skills**: each skill is a `<span class="chip" data-skill="..." data-label="..." data-tip="...">` in `skills.html`. `data-tip` is the explanation shown on hover; `data-label` is what shows up in the Loadout tray.

## A note on the design

The signal/telemetry theme was chosen to avoid the generic dark "terminal/IDE" look common in templated developer portfolios, while staying clearly tech-related without looking like a literal game. Each page keeps the same blue-and-magenta color language but gets its own background motif and structure (a timeline on About, an equipment-bay layout on Skills, a split-channel layout on Projects, a warm "open channel" glow on Contact) so it's easy to tell pages apart at a glance. Headings are kept in plain English throughout, with the signal-themed flavor text (panel numbers, frequencies, "channels") used as accent rather than the main way anything is explained.
