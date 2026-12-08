import { PORTFOLIO_PROJECTS } from './portfolioProjects'

// The Legend
import legendLobby from '../assets/images/bespoke-lobby.jpg'
import legendLiving from '../assets/images/VIEWS/INTERIOR VIEW/FORMAL LIVING ROOM.JPG'
import legendBedroom from '../assets/images/VIEWS/INTERIOR VIEW/MB1.JPG'
import legendBathroom from '../assets/images/VIEWS/INTERIOR VIEW/MB2 TOILET.JPG'

// Kachna Hotel
import kachnaExterior from '../assets/images/kachna-hotel-exterior.jpg'
import kachnaEntrance from '../assets/images/kachna-hotel.jpg'

// Sahil Elegant
import sahilFront from '../assets/images/VIEWS/5541-11-AR-Cam- DAY FRNT.jpg'
import sahilDusk from '../assets/images/VIEWS/5541-11-AR-3D-cam-1 DUSK  Front+ LIGHT.jpg'
import sahilSignage from '../assets/images/VIEWS/5541-11-AR-3D-DAY S-7.jpg'
import sahilAerial from '../assets/images/VIEWS/5541-11-AR-3D-DAY S-9 BRD.jpg'
import sahilEntry from '../assets/images/VIEWS/5541-11-AR-3D-DAY S-15.jpg'
import sahilGarden from '../assets/images/VIEWS/5541-11-AR-3D-DAY S-5.jpg'
import sahilPool from '../assets/images/VIEWS/5541-11-AR-3D-S-0011.jpg'
import sahilYoga from '../assets/images/VIEWS/5541-11-AR-3D-S1 YOGA.jpg'
import sahilLobby from '../assets/images/VIEWS/AMINETY FLOOR/LOBBY VIEW/cam 1.jpg'
import sahilBanquet from '../assets/images/VIEWS/AMINETY FLOOR/BANQUET HALL/cam 3.jpg'
import sahilGym from '../assets/images/VIEWS/AMINETY FLOOR/GYM/cam 2.jpg'
import sahilFoyer from '../assets/images/VIEWS/WhatsApp Image 2025-04-26 at 8.12.15 PM (7).jpeg'
import sahilConsole from '../assets/images/VIEWS/WhatsApp Image 2025-04-26 at 8.12.15 PM (5).jpeg'

// Blowhot
import blowhotGallery from '../assets/images/Blowhot Gallery shoot 7.JPG'
import blowhotKitchen from '../assets/images/KI 2.JPG'
import blowhotReception from '../assets/images/VS125723-HDR.jpg'
import blowhotWall from '../assets/images/VS125805-HDR.jpg'
import blowhotCafe from '../assets/images/VS125855-HDR.jpg'
import blowhotBoardroom from '../assets/images/VS125665-HDR.jpg'
import blowhotCabin from '../assets/images/VS125491-HDR.jpg'
import blowhotOffice from '../assets/images/VS125555-HDR.jpg'

/**
 * To change a project's photos without editing code, put them in
 * src/assets/projects/<slug>/ (for example the-legend/01.jpg, 02.jpg).
 * They replace the list below, in file-name order. The first one is the
 * large photo at the top of the page.
 */
const FOLDER_PHOTOS = import.meta.glob('../assets/projects/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
    eager: true,
    import: 'default',
})

const photosFromFolder = (slug) =>
    Object.keys(FOLDER_PHOTOS)
        .filter((path) => path.split('/').at(-2) === slug)
        .sort()
        .map((path) => FOLDER_PHOTOS[path])

// Without "images" a project shows its card photo; without "description" it has no "About" section.
const DETAILS = {
    junomontena: {
        description: 'Junomontena is a large-scale residential development where the architectural composition extends beyond the towers to the spaces that connect them. The curved arrangement of the high-rise blocks creates a distinctive skyline, with strong vertical elements and repetitive balcony patterns defining their elevations. At the ground level, landscaped gardens, pedestrian pathways and shared recreational spaces introduce a more intimate scale to the development. A contemporary, glass-fronted amenity structure sits within this landscape, offering a visual contrast to the residential towers. The project places equal emphasis on the built form and its surrounding open spaces, establishing a residential environment with a clear architectural identity.',
    },
    'the-legend': {
        eyebrow: 'Residential Architecture & Interiors',
        description: 'The design brings together a strong architectural character with a carefully considered material palette. A striking entrance lobby sets the tone, with sweeping curves, marble-clad walls, reflective surfaces and sculptural installations creating a sense of arrival. The residential interiors offer a softer contrast, where fluid forms, subtle textures and contemporary furnishings introduce warmth and comfort. From the dramatic scale of the common spaces to the finer details of the interiors, the design maintains a distinct visual identity while responding to the function of each space.',
        images: [legendLobby, legendLiving, legendBedroom, legendBathroom],
    },
    'sahil-elegant': {
        description: "Sahil Elegant brings together contemporary residential architecture and a refined approach to interior design. The building's façade is defined by strong vertical frames, layered balconies and warm accents, creating a distinct identity within the urban landscape. At the entrance, a double-height lobby introduces a sense of scale, with natural stone finishes, sculptural lighting and carefully composed seating areas. The residential interiors take a more intimate approach, combining softer forms, rich textures and understated detailing. Together, these spaces establish a cohesive design language, balancing the architectural presence of the building with the comfort and character of its interiors.",
        images:[sahilFront, sahilDusk, sahilSignage, sahilAerial, sahilEntry, sahilGarden, sahilPool, sahilYoga, sahilLobby, sahilBanquet, sahilGym, sahilFoyer, sahilConsole],
    },
    'kachna-hotel': {
        description: 'At Kachna Hotel, the architecture and interiors explore two distinct design languages. The building takes a contemporary approach, with a stepped façade, generous glazing and landscaped terraces that break down its scale. The interiors, however, draw from a more classical vocabulary. Ornamental detailing, richly patterned walls and imposing columns establish a formal character, while the guest rooms offer a quieter setting with warm wood finishes and muted tones. The contrast is deliberate in its visual expression, giving the hotel a distinctive identity across its public and private spaces, without compromising on the practical considerations of hospitality design.',
        images: [kachnaExterior, kachnaEntrance],
    },
    'gaurav-garden': {
        description: 'Gaurav Garden explores different expressions of hospitality through spaces designed for dining, leisure and celebrations. The tea lounge takes a relaxed approach, with earthy tones, textured surfaces, warm wood finishes and an open seating arrangement. In contrast, the banquet hall embraces a more formal aesthetic, with classical wall panelling, intricate detailing and statement chandeliers establishing its grand proportions. The dining spaces introduce a contemporary character through sculptural lighting, bespoke furniture and subtle colour accents. Each setting has been given its own identity, reflecting the varied experiences and occasions the property is designed to accommodate.',
    },
    'sr-square': {
        description: "SR Square is defined by a contemporary architectural form that gives the commercial development a strong presence within its surroundings. The building's expansive glass façade is articulated through continuous horizontal bands, rounded corners and subtly staggered floor plates, creating a sense of movement across its elevation. A more transparent lower level establishes a visual connection with the street, while the upper floors maintain a consistent architectural rhythm. The perforated detailing along the roofline adds a distinct finishing element. The result is a clean, well-defined commercial structure where proportion, geometry and façade treatment establish its architectural identity.",
    },
    blowhot: {
        description:'For Blowhot, the interiors reflect two sides of the brand: its professional approach to kitchen appliances and its more energetic, contemporary identity. The product display gallery is planned around accessibility and function, with dedicated demonstration areas, organised displays and focused lighting. A warmer palette of timber, tan leather and textured finishes defines the adjoining lounge, offering a comfortable setting for conversations and meetings. The reception and informal seating areas introduce a bolder expression through vibrant colours, graphic installations and playful detailing. The result is a workplace and showroom that accommodates different functions while giving the brand a recognisable physical identity.',
        images:[blowhotGallery, blowhotKitchen, blowhotReception, blowhotWall, blowhotCafe, blowhotBoardroom, blowhotCabin, blowhotOffice],
    },
}

export function getProjectDetail(slug) {
    const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
    if (!project) return null

    const details = DETAILS[slug] ?? {}
    const folderPhotos = photosFromFolder(slug)

    return {
        name: project.title,
        category: project.category,
        eyebrow: details.eyebrow ?? `${project.category} · ${project.subtitle}`,
        description: details.description,
        images: folderPhotos.length ? folderPhotos : details.images ?? [project.img],
    }
}
