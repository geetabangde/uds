/*
  Which music plays where on the site.

  The site has two songs (the MP3 files in src/assets/audio/tracks/).
  - The Home page uses both: as the visitor scrolls from one section to the next, the music
    cross-fades from one song to the other.
  - Every other page plays only the first song of the Home page (song 1, the one that opens the
    Home page) from top to bottom, and it does not change while scrolling.
  Pages listed in CHANGING_PAGES below change songs by section like the Home page does; all the
  other pages use OTHER_PAGES_SCENE.

  Internally each section has a "mood", and the songs are given to the moods in file-name order:
      01-...  ->  'intro'   (song 1)  opening moments of a page
      02-...  ->  'work'    (song 2)  projects, studio, jobs
      03-...  ->  'energy'  (song 3)  stats, process, awards
      04-...  ->  'calm'    (song 4)  blogs, forms and the footer
  With only two songs in the folder, the moods share them: intro and energy play song 1, work
  and calm play song 2. The sections below alternate between the two, so the song changes at
  every new section. To bring back more variety, put a third and fourth song into the folder
  (03-..., 04-...); the same sections then use them. Two spare songs are kept in
  src/assets/audio/spare/ for that.

  SECTIONS says which mood a part of a page has: the first matching section that is under the
  middle of the screen decides. When the visitor scrolls into a section with a different mood,
  the music cross-fades to that mood's song. Put the more specific selectors first (the footer
  comes first because it sits inside some pages).
  An optional third value moves the line that is checked: 0.5 is the middle of the screen
  (the default), 0.85 is near the bottom, 0.3 is in the upper part. The footer uses 0.85 and the
  short page tops use 0.3, because those would hardly ever reach the middle of the screen.
*/

export const SCENE_ORDER = ['intro', 'work', 'energy', 'calm']

// Pages that change songs while scrolling. Add a page (for example '/about') to give it the same
// section-by-section music; its sections are already listed below.
export const CHANGING_PAGES = ['/']

// The mood of every other page, from top to bottom: 'intro' = song 1, the first song of the Home page
export const OTHER_PAGES_SCENE = 'intro'

export const SECTIONS = [
    // every page
    ['.footer', 'calm', 0.85],

    // Home
    ['.yode-hero', 'intro'],
    ['.sticky-reveal', 'work'],
    ['.projects-grid', 'energy'],
    ['.home-blog', 'calm'],
    ['.svc-showcase', 'energy'],
    ['.process-section', 'work'],
    ['.awards-section', 'energy'],
    ['.lets-talk', 'calm'],

    // About
    ['.about-page__hero', 'intro', 0.3],
    ['.about-stats-new', 'work'],
    ['.about-content-section', 'energy'],
    ['.about-leadership', 'calm'],
    ['.about-page__practice', 'energy'],

    // Projects and a project page
    ['.yd-page', 'energy'],
    ['.pd-page', 'energy'],

    // Careers
    ['.careers-hero', 'intro', 0.3],
    ['.why-join', 'work'],
    ['.open-positions', 'energy'],

    // Contact
    ['.contact-hero', 'intro', 0.3],
    ['.contact-form-section', 'calm'],
    ['.contact-info-section', 'energy'],

    // Blogs
    ['.blogs-hero', 'intro', 0.3],
    ['.blogs-page', 'calm'],
]

// A page with no section above matching the middle of the screen uses this
export const DEFAULT_SCENE = { '/': 'intro' }
export const FALLBACK_SCENE = 'work'
