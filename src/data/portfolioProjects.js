import legendImg from '../assets/images/bespoke-lobby.jpg'
import sahilImg from '../assets/images/VIEWS/5541-11-AR-Cam- DAY FRNT.jpg'
import junomontenaImg from '../assets/images/junomontena.jpg'
import srSquareImg from '../assets/images/sr-square.jpg'
import blowhotImg from '../assets/images/Blowhot Gallery shoot 7.JPG'
import kachnaImg from '../assets/images/kachna-hotel.jpg'
import gauravImg from '../assets/images/gaurav-garden.jpg'

// Add area: '50,000 sqft' to a project to show it under the name on its card
// tile sets the card height on the Projects page (no tile = landscape 3:2):
//   'square' = 1:1, 'tall' = 3:4 portrait, 'xtall' = 3:5 portrait.
// Only give the portrait shapes to large pictures (about 900 px wide or more);
// the small ones look soft when they are cropped that way.
// Mixing different tiles side by side gives the uneven masonry look.
export const PORTFOLIO_PROJECTS = [
    { slug: 'the-legend', title: 'The Legend', subtitle: 'Lobby', category: 'RESIDENTIAL', year: '2025', area: '50,000 sqft', img: legendImg, tile: 'square' },
    { slug: 'sahil-elegant', title: 'Sahil Elegant', subtitle: 'Tower', category: 'RESIDENTIAL', area: '50,000 sqft', img: sahilImg, tile: 'xtall' },
    { slug: 'kachna-hotel', title: 'Kachna Hotel', subtitle: 'Entrance', category: 'HOSPITALITY', area: '50,000 sqft', img: kachnaImg, tile: 'tall' },
    { slug: 'gaurav-garden', title: 'Gaurav Garden', subtitle: 'Banquet', category: 'HOSPITALITY', area: '50,000 sqft', img: gauravImg },
    { slug: 'sr-square', title: 'SR Square', subtitle: 'Facade', category: 'CORPORATE', area: '50,000 sqft', img: srSquareImg },
    { slug: 'blowhot', title: 'Blowhot', subtitle: 'Gallery', category: 'CORPORATE', area: '50,000 sqft', img: blowhotImg, tile: 'tall' },
    { slug: 'junomontena', title: 'Junomontena', subtitle: 'Courtyard', category: 'RESIDENTIAL', area: '50,000 sqft', img: junomontenaImg },
]
