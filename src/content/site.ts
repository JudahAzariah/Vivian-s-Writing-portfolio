/* ============================================================================
 *  VIVIAN'S WRITING PORTFOLIO — YOUR CONTENT LIVES HERE
 * ----------------------------------------------------------------------------
 *  This is the ONE file to edit for text, photos, music and essays.
 *
 *  Files live in the  public/  folder:
 *    public/images/  ← photos (.webp, .jpg or .png)
 *    public/pdfs/    ← essay PDFs + their small preview images (.webp)
 *
 *  Only edit the text inside quotes '…' below.
 * ========================================================================== */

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
  intro: string; // ✏️ optional short introduction at the top of the essay page ('' to hide)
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
    intro: '',
    accent: 'olive',
    versions: [draft('evaluation-essay', 'Evaluation Essay', 'draft', 4, 104), draft('evaluation-essay', 'Evaluation Essay', 'final', 4, 105)],
  },
  {
    slug: 'argument-essay',
    title: 'Argument Essay',
    description: '',
    intro: '',
    accent: 'mustard',
    versions: [draft('argument-essay', 'Argument Essay', 'draft', 4, 41), draft('argument-essay', 'Argument Essay', 'final', 5, 118)],
  },
  {
    slug: 'literary-analysis',
    title: 'Literary Analysis',
    description: '',
    intro: '',
    accent: 'plum',
    versions: [
      draft('literary-analysis', 'Literary Analysis Essay', 'draft', 5, 268),
      draft('literary-analysis', 'Literary Analysis Essay', 'final', 8, 132),
    ],
  },
];

/* ---------------------------------------------------------------------------
 *  5. GOALS PAGE — Studio Writing files from the semester
 * ------------------------------------------------------------------------- */
export const goals = {
  title: 'Goals',
  subtitle: 'My Studio Writing from the semester: plans, process, and goals for each essay.',
};

/* Each Studio Writing is one PDF in public/pdfs/ plus a small preview image.
   Uses the same shape as an essay above, with one file in `versions`. */
const studio = (week: number, pages: number, sizeKB: number): DraftVersion => ({
  label: `Week ${week}`,
  name: `Week ${week}`,
  pdf: `/pdfs/studio-writing-week-${week}.pdf`,
  preview: `/pdfs/studio-writing-week-${week}.webp`,
  fileName: `Week ${week} - Studio Writing.pdf`,
  pages,
  sizeKB,
});

export const studioWritings: Essay[] = [
  {
    slug: 'week-3',
    title: 'Week 3',
    description: 'September 25, 2026 · Opening ideas for the Evaluation Essay: “What makes an artist?”',
    intro: '',
    accent: 'olive',
    versions: [studio(3, 1, 34)],
  },
  {
    slug: 'week-5',
    title: 'Week 5',
    description: 'October 9, 2026 · Plans for this writing portfolio and my essay process.',
    intro: '',
    accent: 'mustard',
    versions: [studio(5, 2, 72)],
  },
  {
    slug: 'week-9',
    title: 'Week 9',
    description: 'November 6, 2026 · How I drafted and revised the Argument Essay.',
    intro: '',
    accent: 'plum',
    versions: [studio(9, 2, 50)],
  },
  {
    slug: 'week-13',
    title: 'Week 13',
    description: 'December 4, 2026 · How I drafted and revised the Literary Analysis Essay.',
    intro: '',
    accent: 'olive',
    versions: [studio(13, 2, 52)],
  },
];

/* ---------------------------------------------------------------------------
 *  6. REFLECTIONS PAGE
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

/* The Final Reflection, shown on the Reflections page as a PDF card (same
   style as the essays). PDF + preview live in public/pdfs/. */
export const finalReflection: Essay = {
  slug: 'final-reflection',
  title: 'Final Reflection',
  description: 'My Journey as a Writer',
  intro: '',
  accent: 'plum',
  versions: [
    {
      label: 'Final',
      name: 'Final Reflection',
      pdf: '/pdfs/final-reflection.pdf',
      preview: '/pdfs/final-reflection.webp',
      fileName: 'Final Reflection - Vivian Martins.pdf',
      pages: 4,
      sizeKB: 104,
    },
  ],
};
