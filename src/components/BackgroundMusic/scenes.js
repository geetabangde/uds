/*
  Which music plays where on the site.

  The site has four "moods" (scenes). Each song in src/assets/audio/tracks/ belongs to one mood,
  in file-name order:
      01-...  ->  'intro'   opening moments of a page
      02-...  ->  'work'    projects, studio, services
      03-...  ->  'energy'  stats, process, awards, jobs
      04-...  ->  'calm'    blogs, forms and the footer
  So to use your own songs, name them 01-..., 02-..., 03-... and 04-... (MP3) and drop them
  into that folder. With fewer songs, the moods share them.

  SECTIONS says which mood a part of a page has: the first matching section that is under the
  middle of the screen decides. When the visitor scrolls into a section with a different mood,
  the music cross-fades to that mood's song. Put the more specific selectors first (the footer
  comes first because it sits inside some pages).
  An optional third value moves the line that is checked: 0.5 is the middle of the screen
  (the default), 0.85 is near the bottom, 0.3 is in the upper part. The footer uses 0.85 and the
  short page tops use 0.3, because those would hardly ever reach the middle of the screen.
*/

export const SCENE_ORDER = ['intro', 'work', 'energy', 'calm']

export const SECTIONS = [
    // every page
    ['.footer', 'calm', 0.85],

    // Home
    ['.yode-hero', 'intro'],
    ['.sticky-reveal', 'work'],
    ['.projects-grid', 'energy'],
    ['.home-blog', 'calm'],
    ['.svc-showcase', 'work'],
    ['.process-section', 'energy'],
    ['.awards-section', 'work'],
    ['.lets-talk', 'calm'],

    // About
    ['.about-page__hero', 'intro', 0.3],
    ['.about-stats-new', 'work'],
    ['.about-content-section', 'energy'],
    ['.about-leadership', 'calm'],
    ['.about-page__practice', 'work'],

    // Projects and a project page
    ['.yd-page', 'energy'],
    ['.pd-page', 'work'],

    // Careers
    ['.careers-hero', 'intro', 0.3],
    ['.why-join', 'work'],
    ['.open-positions', 'energy'],

    // Contact
    ['.contact-hero', 'intro', 0.3],
    ['.contact-form-section', 'calm'],
    ['.contact-info-section', 'work'],

    // Blogs
    ['.blogs-hero', 'intro', 0.3],
    ['.blogs-page', 'calm'],
]

// A page with no section above matching the middle of the screen uses this
export const DEFAULT_SCENE = { '/': 'intro' }
export const FALLBACK_SCENE = 'work'
