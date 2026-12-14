import legendImg from '../assets/images/bespoke-lobby.jpg'
import sahilImg from '../assets/images/VIEWS/5541-11-AR-Cam- DAY FRNT.jpg'
import blowhotImg from '../assets/images/Blowhot Gallery shoot 7.JPG'

// Card pictures of the Projects page: src/assets/project-covers/<slug>.jpg (about 1000 px).
// The photos on each project's own page are in src/assets/projects/<slug>/ (see projectDetails.js).
const COVERS = import.meta.glob('../assets/project-covers/*.jpg', { eager: true, import: 'default' })
const cover = (slug) => COVERS[`../assets/project-covers/${slug}.jpg`]

// Built-up area of each project, shown under the name on its card (for example '2,50,000 sq ft').
// Leave '' where the area is not known: the card then shows only the name.
const AREAS = {
    'the-legend': '50,000 sqft',
    'sahil-elegant': '50,000 sqft',
    'kachna-hotel': '50,000 sqft',
    'itc-storii-coonoor': '50,000 sqft',
    'path-bungalow': '50,000 sqft',
    'ntt-data-center-airoli': '50,000 sqft',
    junomontena: '50,000 sqft',
    blowhot: '50,000 sqft',
    'icon-tower': '50,000 sqft',
    'gaurav-garden': '50,000 sqft',
    'sr-square': '50,000 sqft',
    ekaam: '50,000 sqft',
    'v4-villa-indore': '50,000 sqft',
    'dornate-residences': '50,000 sqft',
    'medical-campus-bharuch': '50,000 sqft',
    ather: '50,000 sqft',
    'mirchandani-residence': '50,000 sqft',
    'srm-terraces': '50,000 sqft',
    'snh-hospital-raipur': '50,000 sqft',
    'v3-villa-raipur': '50,000 sqft',
    'juniper-prospera': '50,000 sqft',
    'drk-crest-sahil': '50,000 sqft',
    'dornate-it-park': '50,000 sqft',
    'kv-residential-school': '50,000 sqft',
    'bombay-port-trust': '50,000 sqft',
    'balaji-terraces-thane': '50,000 sqft',
    'military-school-shirpur': '50,000 sqft',
    'balaji-kalyan': '50,000 sqft',
}

// The list order is the order on the Projects page.
// tile sets the card height on the Projects page (no tile = landscape 3:2):
//   'square' = 1:1, 'tall' = 3:4 portrait, 'xtall' = 3:5 portrait.
// Only give the portrait shapes to large pictures (about 900 px wide or more);
// the small ones look soft when they are cropped that way.
// Mixing different tiles side by side gives the uneven masonry look.
const PROJECT_LIST = [
    { slug: 'the-legend', title: 'The Legend', subtitle: 'Lobby', category: 'RESIDENTIAL', year: '2025', img: legendImg, tile: 'square' },
    { slug: 'sahil-elegant', title: 'Sahil Elegant', subtitle: 'Tower', category: 'RESIDENTIAL', img: sahilImg, tile: 'xtall' },
    { slug: 'kachna-hotel', title: 'Kachna Hotel', subtitle: 'Hotel', category: 'HOSPITALITY', img: cover('kachna-hotel') },
    { slug: 'itc-storii-coonoor', title: 'ITC Storii', subtitle: 'Resort, Coonoor', category: 'HOSPITALITY', img: cover('itc-storii-coonoor'), tile: 'square' },
    { slug: 'path-bungalow', title: 'Path Bungalow', subtitle: 'Villa', category: 'HOMES', img: cover('path-bungalow') },
    { slug: 'ntt-data-center-airoli', title: 'NTT Data Center', subtitle: 'Airoli', category: 'INFRASTRUCTURE', img: cover('ntt-data-center-airoli') },
    { slug: 'junomontena', title: 'Junomontena', subtitle: 'Residences', category: 'RESIDENTIAL', img: cover('junomontena'), tile: 'tall' },
    { slug: 'blowhot', title: 'Blowhot', subtitle: 'Gallery', category: 'COMMERCIAL', img: blowhotImg, tile: 'square' },
    { slug: 'icon-tower', title: 'Icon Tower', subtitle: 'Residences', category: 'RESIDENTIAL', img: cover('icon-tower') },
    { slug: 'gaurav-garden', title: 'Gaurav Garden', subtitle: 'Banquet', category: 'HOSPITALITY', img: cover('gaurav-garden') },
    { slug: 'sr-square', title: 'SR Square', subtitle: 'Facade', category: 'INFRASTRUCTURE', img: cover('sr-square'), tile: 'xtall' },
    { slug: 'ekaam', title: 'Ekaam', subtitle: 'Showroom', category: 'COMMERCIAL', img: cover('ekaam'), tile: 'tall' },
    { slug: 'v4-villa-indore', title: 'V4 Villa', subtitle: 'Indore', category: 'HOMES', img: cover('v4-villa-indore') },
    { slug: 'dornate-residences', title: "D'ornate", subtitle: 'Residences', category: 'RESIDENTIAL', img: cover('dornate-residences'), tile: 'tall' },
    { slug: 'medical-campus-bharuch', title: 'Medical Campus', subtitle: 'Bharuch', category: 'INFRASTRUCTURE', img: cover('medical-campus-bharuch') },
    { slug: 'ather', title: 'Ather', subtitle: 'Experience Centre', category: 'COMMERCIAL', img: cover('ather') },
    { slug: 'mirchandani-residence', title: 'Mirchandani Residence', subtitle: 'Interiors', category: 'HOMES', img: cover('mirchandani-residence'), tile: 'square' },
    { slug: 'srm-terraces', title: 'SRM Terraces', subtitle: 'Residences', category: 'RESIDENTIAL', img: cover('srm-terraces') },
    { slug: 'snh-hospital-raipur', title: 'SNH Hospital', subtitle: 'Raipur', category: 'INFRASTRUCTURE', img: cover('snh-hospital-raipur'), tile: 'square' },
    { slug: 'v3-villa-raipur', title: 'V3 Villa', subtitle: 'Raipur', category: 'HOMES', img: cover('v3-villa-raipur') },
    { slug: 'juniper-prospera', title: 'Juniper Prospera', subtitle: 'Residences', category: 'RESIDENTIAL', img: cover('juniper-prospera') },
    { slug: 'drk-crest-sahil', title: 'DRK Crest', subtitle: 'Sahil', category: 'RESIDENTIAL', img: cover('drk-crest-sahil') },
    { slug: 'dornate-it-park', title: 'Dornate IT Park', subtitle: 'IT Park', category: 'INFRASTRUCTURE', img: cover('dornate-it-park'), tile: 'square' },
    { slug: 'kv-residential-school', title: 'KV Residential School', subtitle: 'School', category: 'INFRASTRUCTURE', img: cover('kv-residential-school') },
    { slug: 'bombay-port-trust', title: 'Bombay Port Trust', subtitle: 'Marina', category: 'HOSPITALITY', img: cover('bombay-port-trust') },
    { slug: 'balaji-terraces-thane', title: 'Balaji Terraces', subtitle: 'Thane', category: 'RESIDENTIAL', img: cover('balaji-terraces-thane'), tile: 'tall' },
    { slug: 'military-school-shirpur', title: 'Military School', subtitle: 'Shirpur', category: 'INFRASTRUCTURE', img: cover('military-school-shirpur') },
    { slug: 'balaji-kalyan', title: 'Balaji Kalyan', subtitle: 'Residences', category: 'RESIDENTIAL', img: cover('balaji-kalyan'), tile: 'tall' },
]

export const PORTFOLIO_PROJECTS = PROJECT_LIST.map((project) => ({ ...project, area: AREAS[project.slug] }))
