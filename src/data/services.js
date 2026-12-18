import architectureImg from '../assets/projects/kachna-hotel/01.jpg'
import interiorImg from '../assets/images/VIEWS/INTERIOR VIEW/FORMAL LIVING ROOM.JPG'
import landscapeImg from '../assets/images/VIEWS/5541-11-AR-3D-S1 YOGA.jpg'

// The service pages (/services/<slug>). The text is taken from the UDS company profile
// and the About page; change it here. `projects` are slugs from portfolioProjects.js.
export const SERVICES = [
    {
        slug: 'architecture',
        num: '01',
        title: 'Architecture',
        img: architectureImg,
        imgAlt: 'Kachna Hotel, an architecture project by UDS',
        lead: 'UDS designs buildings across residential, commercial, corporate, hospitality, healthcare and restoration projects, bringing together design expertise, technical knowledge and a structured approach to project delivery.',
        about: [
            'Every project begins with an understanding of the client’s requirements, the site’s context and the people who will use the space. This informs an approach that balances design, functionality, materiality and long-term performance.',
            'Each UDS project develops its own character, shaped by purpose and context. Attention to detail, clear communication and a commitment to quality remain consistent throughout.',
        ],
        sectorsTitle: 'What we design',
        sectors: ['Hospitality', 'Institutional', 'Corporate', 'Homes', 'Mixed use', 'Residential'],
        projects: ['kachna-hotel', 'sahil-elegant', 'sr-square'],
    },
    {
        slug: 'interior-design',
        num: '02',
        title: 'Interior Design',
        img: interiorImg,
        imgAlt: 'A formal living room designed by UDS',
        lead: 'The multidisciplinary structure of UDS allows architecture and interiors to be developed together, with a shared understanding of the project’s larger objectives and finer details.',
        about: [
            'Material selection, spatial planning, proportion and detailing are considered with equal care. The studio places particular emphasis on longevity, creating interiors that can stay in use without frequent changes or unnecessary maintenance.',
            'This thinking extends to furniture, furnishings and finishes, where durability, comfort and lasting relevance are as important as visual appeal.',
        ],
        sectorsTitle: 'What we design',
        sectors: ['Homes / Apartments', 'Workplace', 'Hotels', 'Retail', 'Leisure'],
        projects: ['the-legend', 'gaurav-garden', 'blowhot'],
    },
    {
        slug: 'landscape',
        num: '03',
        title: 'Landscape',
        img: landscapeImg,
        imgAlt: 'A landscape design by UDS',
        lead: 'Gardens, terraces and open spaces designed with the same attention to context, function and everyday use as the buildings around them.',
        about: [
            'At UDS, design is guided by the belief that a space should respond to the people who use it and the purpose it serves. Every project begins with its own requirements, opportunities and constraints.',
            'The studio places particular emphasis on longevity, creating spaces that can stay in use without frequent changes or unnecessary maintenance.',
        ],
        sectorsTitle: 'What we design',
        sectors: ['Private gardens', 'Resorts & clubs', 'Roof terraces', 'Public parks', 'Masterplans'],
        projects: ['junomontena', 'itc-storii-coonoor', 'bombay-port-trust'],
    },
]

// How a project moves from the first conversation to completion (the same for every service)
export const PROCESS = [
    { title: 'Brief and site', text: 'We begin by understanding the client’s brief, expectations and site requirements.' },
    { title: 'Research and planning', text: 'Research and planning follow, with regular communication and direct access to the partners at important stages.' },
    { title: 'Design development', text: 'Ideas are evaluated for functionality, aesthetic direction and practical feasibility.' },
    { title: 'Drawings and approvals', text: 'Detailed drawings, material selection, consultant coordination and the necessary approvals.' },
    { title: 'Site supervision', text: 'The studio stays involved through to completion, keeping work on schedule and up to standard.' },
]

export const getService = (slug) => SERVICES.find((service) => service.slug === slug)
