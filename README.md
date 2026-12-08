# Vivian's Writing Portfolio

*A Journey Through Writing, Revision, and Reflection.* An English writing portfolio with a warm cream, plum and olive design.

Built with **React + Vite + TypeScript + Tailwind CSS + React Router + Framer Motion + Lucide icons**. There is no backend, so it can be hosted free on Vercel.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install        # first time only
npm run dev        # starts the site at http://localhost:5173
```

Save any file and the browser updates on its own.

```bash
npm run build      # builds the production site into /dist (checks for errors)
npm run preview    # previews that production build locally
```

---

## 2. Add your own content

**Every piece of content lives in `src/content/`.** You don't need to touch anything else.

| What | Where | How |
|---|---|---|
| Site name, welcome text, footer term | `src/content/site.ts` | Edit the text inside the quotes. Lines marked ✏️ are meant for you. |
| **Goals page** (Studio Writing files) | `site.ts` → `goals` and `studioWritings` | Edit the page subtitle and each file's `description`. PDFs are `public/pdfs/studio-writing-week-N.pdf` with a `.webp` preview. |
| **Word-count chart** (Reflections page) | `site.ts` → `reflections.wordCounts` | Change the numbers or months. The bars, percentages and "2.2×" headline update automatically. |
| **Photos** | `public/images/` + `site.ts` | Home photo: `home.heroImage`. Revisions banner: `revisions.headerImage`. Reflections banner: `reflections.headerImage` (empty for now). Put the photo in `public/images/` and set the path, e.g. `'/images/my-photo.jpg'`. Keep photos under ~300 KB; resize big phone photos first (e.g. with squoosh.app). |
| **YouTube music** | `site.ts` → `music` | Already set to `https://youtu.be/MadEqVeRFuM`. To change it, paste another link. Leave `songTitle: ''` to show the video's own title, or type your own. |
| **Essay PDFs** | `public/pdfs/` | Each essay has a `-draft.pdf` and a `-final.pdf`, plus a small `.webp` preview of page 1. To replace a PDF, save the new one with **the same file name**. If the first page changed, also replace the `.webp` preview. Any screenshot of the top of page 1, about 600 px wide, works. |
| Essay descriptions & intros | `site.ts` → `essays` | Edit `description` (Revisions page) and `intro` (top of the essay page). If a PDF's page count changes, update the number in its `draft(…)` line. |
| **Reflection Essay** | `src/content/reflection.md` | See below. |

### Pasting your reflection

1. Open `src/content/reflection.md`.
2. Delete the placeholder line and paste your essay. **Each line of text becomes a paragraph.**
3. Optional formatting: `# Title` makes a centered title, `## Section` makes a heading, `> quote` makes a quotation.

### How the PDFs stay fast

Visitors only download the small previews (about 20 KB each) when they open the Revisions page. A PDF downloads only when someone opens that draft. On a computer it opens inside the page. On a phone they tap "Open PDF", because phones can't show PDFs inside a web page.

### Changing colors or fonts

The palette is at the top of `src/index.css` (`--color-plum`, `--color-olive`, and so on). Change a value there and the whole site updates.

---

## 3. Deploy free on Vercel (GitHub → Vercel)

### Step A: Put the project on GitHub
1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Click **New repository**. Name it e.g. `readywriter-portfolio`, leave it **empty** (no README), and click **Create**.
3. Upload the project:
   - **Easiest (no command line):** on the new repo page click **"uploading an existing file"** and drag in every file and folder **except `node_modules` and `dist`**. Click **Commit changes**.
   - **Or with Git** (install from [git-scm.com](https://git-scm.com)), from the project folder:
     ```bash
     git init
     git add .
     git commit -m "ReadyWriter Portfolio"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/readywriter-portfolio.git
     git push -u origin main
     ```

### Step B: Connect Vercel
1. Go to [vercel.com](https://vercel.com) and choose **Sign Up → Continue with GitHub**. Pick the free **Hobby** plan.
2. Click **Add New… → Project**, find `readywriter-portfolio`, and click **Import**.
3. Vercel detects **Vite** automatically. The defaults are correct:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. After about a minute you get a free link like `https://readywriter-portfolio.vercel.app` to share with your professor.

### Step C: Update the site later
Edit your files, then upload or push the changes to GitHub. **Vercel redeploys automatically** within a minute. If you upload through the GitHub website, open the file in your repo, click the ✏️ pencil, paste, and commit. That counts as an update.

> `vercel.json` sends every address to the app, so refreshing or sharing a link like `/revisions/argument-essay` works and never shows a 404.

---

## 4. How the music works

- The player is part of the shared page layout (`src/components/Layout.tsx`), outside the swapped pages, so **it is never re-created when you navigate**. The song keeps playing from Home to Revisions to Reflections.
- It uses the official **YouTube IFrame Player API**. Browsers block autoplay with sound, so music only starts when a visitor presses **Play**.
- The visitor's volume, mute setting, open or closed panel, and playback position are remembered for the browsing session. After a page refresh the player shows "Press play to resume" and continues from the same spot.
- Click the ⌃ arrow on the player to show the video and the volume slider.
- If the player says "Song unavailable", the video's owner has probably turned off embedding. Pick another upload of the song.

---

## Project structure

```
src/
  content/            ← ✏️ EVERYTHING YOU EDIT
    site.ts           text, photo path, YouTube link, essay titles
    essays/…/v1-3.md  essay drafts
    reflection.md     reflection essay
  components/         Navbar, Footer, Layout, EssayBody, WordCountChart…
  music/              YouTube loader, global MusicProvider, floating MusicPlayer
  pages/              Home, Revisions, EssayPage, Reflections, NotFound
  index.css           color palette, paper textures, typography
public/
  images/             ← put your Brazil photo here
vercel.json           SPA routing for Vercel
```
