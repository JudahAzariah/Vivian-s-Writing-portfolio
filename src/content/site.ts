/* ============================================================================
 *  VIVIAN'S WRITING PORTFOLIO — YOUR CONTENT LIVES HERE
 * ----------------------------------------------------------------------------
 *  This is the ONE file to edit for text, photos, music and essays.
 *
 *  Files live in the  public/  folder:
 *    public/images/  ← photos (.webp, .jpg or .png)
 *    public/pdfs/    ← essay PDFs + their small preview images (.webp)
 *
 *  Your reflection essay text lives in  src/content/reflection.md
 *
 *  Only edit the text inside quotes '…' below.
 * ========================================================================== */

import reflectionText from './reflection.md?raw';

/* ---------------------------------------------------------------------------
 *  1. GENERAL
 * ------------------------------------------------------------------------- */
export const site = {
  title: "Vivian's Writing Portfolio",
  // Name shown in the top navigation bar
  navTitle: "Vivian's Writing Portfolio",
  footerTerm: 'Fall 2026',
  // ✏️ Optional line under the footer title. Leave '' to hide it.
  author: '',
};

/* ---------------------------------------------------------------------------
 *  2. HOME PAGE
 * ------------------------------------------------------------------------- */
export const home = {
  // ✏️ Small label above the big title.
  eyebrow: 'An English Writing Portfolio',
  // ✏️ The welcome paragraph under the big title.
  welcome:
    'Welcome to my writing portfolio. These pages hold the essays I wrote this semester, from the first drafts to the finished pieces, along with what I learned in between.',

  // 📷 Home photo. To change it, put a new photo in public/images/ and
  //    update the path. Leave '' to show a "Coming Soon" placeholder.
  heroImage: '/images/brazil-home.webp',
  heroImageAlt: 'Parque Lage in Rio de Janeiro, with Christ the Redeemer on the mountain above', // ✏️ describes the photo for screen readers
  heroImageCaption: '', // ✏️ optional handwritten caption on the photo frame ('' to hide)
  // ✏️ Image citation shown under the photo
  heroImageCitation: 'Photo by Vivian Martins, 2019.',
};

/* ---------------------------------------------------------------------------
 *  3. BACKGROUND MUSIC (YouTube)
 * ------------------------------------------------------------------------- */
export const music = {
  // 🎵 YouTube link (youtube.com/watch?v=… or youtu.be/…). '' to turn off.
  youtubeUrl: 'https://youtu.be/MadEqVeRFuM',
  // ✏️ Leave songTitle '' to show the YouTube video's own title.
  songTitle: '',
  artist: 'Bossa Nova',
  // Starting volume, 0–100. Background music sounds best fairly quiet.
  volume: 40,
};

/* ---------------------------------------------------------------------------
 *  4. REVISIONS PAGE
 * ------------------------------------------------------------------------- */
export const revisions = {
  title: 'Revisions',
  subtitle: 'Watch each essay grow from first draft to final form.',
  // 📷 Photo shown under the "Revisions" heading ('' to show a placeholder)
  image: '/images/brazil-revisions.webp',
  imageAlt: 'A beach in Niterói looking across the bay to Sugarloaf Mountain and Rio de Janeiro',
  // ✏️ Image citation shown under the photo
  imageCitation: 'Photo by Vivian Martins, 2026.',
};

/* Each draft is a PDF in public/pdfs/ plus a small preview image (.webp)
   of its first page. To replace a PDF, keep the same file name — or change
   the paths below. `pages` and `sizeKB` are only shown on the card. */
export type DraftVersion = {
  label: string; // e.g. "Draft"
  name: string; // e.g. "First Draft"
  pdf: string; // path to the PDF
  preview: string; // path to the preview image
  fileName: string; // name shown on the card (and used when downloading)
  pages: number;
  sizeKB: number;
};

export type Essay = {
  slug: string; // used in the web address: /revisions/<slug>  (don't change)
  title: string;
  description: string; // short line under the title on the Revisions page
  intro: string; // short introduction at the top of the essay page
  // ✏️ A few sentences about this essay, shown under its drafts on the
  //    Revisions page. Each item in the list is one paragraph.
  about: string[];
  accent: 'olive' | 'mustard' | 'plum'; // decorative color (don't need to change)
  versions: DraftVersion[];
};

const draft = (slug: string, title: string, kind: 'draft' | 'final', pages: number, sizeKB: number): DraftVersion => ({
  label: kind === 'draft' ? 'Draft' : 'Final',
  name: kind === 'draft' ? 'First Draft' : 'Final Draft',
  pdf: `/pdfs/${slug}-${kind}.pdf`,
  preview: `/pdfs/${slug}-${kind}.webp`,
  fileName: `${title} - ${kind === 'draft' ? 'Draft' : 'Final'}.pdf`,
  pages,
  sizeKB,
});

export const essays: Essay[] = [
  {
    slug: 'evaluation-essay',
    title: 'Evaluation Essay',
    description: '',
    intro: '[Edit me] A brief introduction to the Evaluation Essay: what I evaluated, why I chose it, and how it changed from draft to final.',
    about: ['[Add a few sentences about your Evaluation Essay here.]'],
    accent: 'olive',
    versions: [draft('evaluation-essay', 'Evaluation Essay', 'draft', 4, 104), draft('evaluation-essay', 'Evaluation Essay', 'final', 4, 105)],
  },
  {
    slug: 'argument-essay',
    title: 'Argument Essay',
    description: '',
    intro: '[Edit me] A brief introduction to the Argument Essay: the question I took on, my position, and how my reasoning sharpened through revision.',
    about: ['[Add a few sentences about your Argument Essay here.]'],
    accent: 'mustard',
    versions: [draft('argument-essay', 'Argument Essay', 'draft', 4, 41), draft('argument-essay', 'Argument Essay', 'final', 5, 118)],
  },
  {
    slug: 'literary-analysis',
    title: 'Literary Analysis',
    description: '',
    intro: '[Edit me] A brief introduction to the Literary Analysis: the work I read closely, the theme I explored, and how my interpretation deepened.',
    about: ['[Add a few sentences about your Literary Analysis here.]'],
    accent: 'plum',
    versions: [
      draft('literary-analysis', 'Literary Analysis Essay', 'draft', 5, 268),
      draft('literary-analysis', 'Literary Analysis Essay', 'final', 8, 132),
    ],
  },
];

/* ---------------------------------------------------------------------------
 *  5. REFLECTIONS PAGE
 * ------------------------------------------------------------------------- */
export const reflections = {
  title: 'Reflections',
  // 📷 Photo shown under the "Reflections" heading, in the same photo frame
  //    as the Home page. Put it in public/images/, e.g.
  //    public/images/brazil-reflections.jpg, and set the path here.
  //    While it's '', a "Photo Coming Soon" space is shown.
  image: '/images/brazil-reflections.webp',
  imageAlt: 'A Brazilian flag flying over a beach full of colorful umbrellas, with a green mountain behind', // ✏️ describe the photo for screen readers
  // ✏️ Image citation shown under the photo
  imageCitation: 'Photo by Vivian Martins, 2025.',
  // Your essay text comes from src/content/reflection.md
  content: reflectionText,

  // 📊 Word-count chart (in chronological order).
  //    Counts = title + body text; Works Cited, Resources Acknowledgment
  //    Statement, Resources Consulted and page headers are excluded.
  chartTitle: 'How My Writing Grew',
  chartNote:
    'Word counts include each essay’s title and body text only. Works Cited, Resources Acknowledgment Statement, Resources Consulted, and page headers are not counted.',
  wordCounts: [
    { essay: 'Evaluation Essay', month: 'October', words: 837 },
    { essay: 'Argument Essay', month: 'November', words: 1296 },
    { essay: 'Literary Analysis Essay', month: 'December', words: 1846 },
  ],
};
