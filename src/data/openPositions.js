export const CAREERS_EMAIL = 'careers@udsarch.com'

const MUMBAI = 'One Lodha Place, Lower Parel (West), Mumbai'
const INDORE = 'South Tukoganj, Indore'

const ABOUT_COMPANY = 'UDS Architects LLP is a forward-thinking firm actively engaged in multidisciplinary architecture and interior design practices, with a project profile ranging from high-end villas, apartment schemes, 5-star hotels, hospitals and educational projects.'

/*
 * A position shows the "View full details" link once it has "details":
 *   facts    – [label, value] pairs shown in a row
 *   about    – paragraph about the company
 *   sections – { heading, points } lists
 *   apply    – { text, email, phone } for a "How to Apply" block (optional)
 */
export const OPEN_POSITIONS = [
    {
        title: 'Process Coordinator (PC)',
        location: INDORE,
        type: 'Full-Time',
        department: 'Operations',
        description: 'We are looking for an organized and proactive Process Coordinator to manage daily workflows, coordinate between departments, track task progress, and ensure timely completion of assigned activities.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Salary', '₹12,000 – ₹15,000 per month'],
                ['Working Days', 'Monday – Saturday (only 4th Saturday off)'],
                ['Working Hours', '10:00 AM – 7:00 PM'],
            ],
            about: 'UDS Architects LLP is a multidisciplinary architecture and interior design firm specializing in high-end villas, residential apartments, five-star hotels, hospitals, and educational projects.',
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Coordinate daily tasks, monitor workflows, and track deadlines.',
                        'Follow up with team members on pending tasks and deliverables.',
                        'Maintain task trackers, Excel sheets, Google Sheets, reports, and documentation.',
                        'Ensure smooth communication and coordination across departments.',
                        'Identify delays, resolve coordination gaps, and escalate issues to management.',
                        'Prepare daily status reports and support administrative activities.',
                        'Use AI tools to improve productivity, reporting, and workflow efficiency.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Bachelor’s degree in any discipline (mandatory).',
                        'Mandatory proficiency in MS Excel, Google Sheets, and MS Office.',
                        'Basic knowledge of AI tools and their practical applications.',
                        'Strong communication, organizational, coordination, and follow-up skills.',
                        'Ability to manage multiple tasks, maintain accurate records, and meet deadlines.',
                        'Experience in coordination, operations, administration, or process management preferred.',
                        'Experience in architecture, interior design, or construction will be an added advantage.',
                    ],
                },
            ],
        },
    },
    {
        title: 'Senior Architect',
        location: MUMBAI,
        type: 'Full-Time',
        department: 'Architecture',
        description: 'We are seeking an experienced and creative Senior Architect to lead architectural projects from concept design through execution, responsible for design development, project coordination, and ensuring projects are delivered on time while maintaining high design and technical standards.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Location', 'One Lodha Place, Lower Parel (West)'],
                ['Working Days / Hours', 'Mon – Sat, 9:30 AM – 6:30 PM (only 4th Saturday off)'],
                ['Experience', '4 – 7 years'],
            ],
            about: ABOUT_COMPANY,
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Lead the design development process from concept to construction documentation.',
                        'Prepare and review architectural drawings, working drawings, and construction details.',
                        'Coordinate with consultants, contractors, and project teams.',
                        'Conduct client meetings and presentations.',
                        'Ensure compliance with local building regulations and approvals.',
                        'Monitor site progress and resolve design or technical issues.',
                        'Guide and mentor junior architects and design team members.',
                        'Maintain project timelines, quality standards, and documentation.',
                        'Participate in design discussions and project strategy.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Bachelor’s or Master’s degree in Architecture (B.Arch / M.Arch).',
                        '4–7 years of professional experience in architecture or design firms.',
                    ],
                },
                {
                    heading: 'Skills Required',
                    points: [
                        'Strong proficiency in AutoCAD (mandatory).',
                        'Knowledge of SketchUp / Revit.',
                        'Good understanding of construction drawings and detailing.',
                        'Experience in project coordination.',
                        'Strong design, problem-solving, and leadership skills.',
                        'Excellent communication and client management abilities.',
                    ],
                },
            ],
        },
    },
    {
        title: 'Executive Assistant',
        location: 'One Lodha Place, Lower Parel, Mumbai',
        type: 'Full-Time',
        department: 'Executive Office',
        description: 'We are looking for a highly reliable, proactive Executive Assistant to work closely with the Managing Director. This role requires exceptional follow-up skills, strong coordination abilities, and the confidence to act as the MD’s voice across the organization.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Location', 'One Lodha Place, Lower Parel, Mumbai (in office)'],
                ['Working Days / Hours', 'Mon – Sat, 9:30 AM – 6:30 PM (only 4th Saturday off)'],
                ['Experience', '3 – 6 years'],
            ],
            about: 'UDS Architects LLP is a forward-thinking firm actively engaged in multidisciplinary architecture and interior design practices, with a project profile ranging from high-end villas, apartment schemes, 5-star hotels, hospitals, and educational projects. We are looking for someone with relevant experience as an Executive Assistant / Secretary / Office Coordinator reporting directly to senior leadership (MD / CEO / Founder). The business runs 24x7, so the EA is also expected to remain reachable by call/WhatsApp outside working hours and on weekends for time-sensitive matters.',
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Manage schedules, emails, meetings, and daily priorities for the MD.',
                        'Delegate tasks to teams and ensure rigorous follow-ups until closure.',
                        'Track commitments, deadlines, and deliverables using structured trackers and daily review rhythms.',
                        'Draft professional emails, letters, and internal communication.',
                        'Coordinate with internal teams, clients, and vendors.',
                        'Conduct online research and prepare reports/trackers with comparisons, not just raw search results.',
                        'Take live notes in meetings and convert them into clear minutes with action items, owners, and deadlines.',
                        'Manage personal and household tasks for the MD as a standard part of the role — travel planning, home vendor coordination, appointments, shopping/errands, and dining/social bookings — handled with the same professionalism and discretion as business work.',
                        'Maintain strict confidentiality of client budgets, project costs, vendor rates, internal team matters, and the MD’s personal information.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Outstanding follow-up and task-tracking skills (non-negotiable).',
                        'Excellent written and spoken English.',
                        'Strong organizational and coordination skills.',
                        'Fast, accurate typing, including real-time dictation for emails and correspondence.',
                        'Working knowledge of MS Excel & Word; comfort with formulas, formatting, and building/maintaining trackers.',
                        'High integrity, reliability, and discretion.',
                    ],
                },
            ],
            apply: { text: 'Interested candidates are requested to share their updated CV at', email: CAREERS_EMAIL, phone: '8962618553' },
        },
    },
    {
        title: 'Site Coordinator (Junior Site Executive)',
        location: INDORE,
        type: 'Full-Time',
        department: 'Site Execution',
        description: 'The Site Coordinator monitors site progress, maintains accurate records, documents work and reports updates to the office team. The role focuses on site documentation, coordination and follow-ups. All technical and design decisions are handled by the authorised office team.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Location', 'South Tukoganj, Indore, Madhya Pradesh'],
                ['Working Days / Hours', 'Mon – Sat, 10:00 AM – 7:00 PM'],
                ['Experience', '0 – 2 years'],
            ],
            about: 'UDS Architects LLP is a multidisciplinary architecture and interior design firm specialising in high-end villas, apartments, hotels, hospitals and educational projects. We are looking for fresh graduates or candidates with up to 2 years of experience in Civil Engineering, Architecture or Interior Design, preferably with exposure to residential or interior project sites.',
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Visit assigned project sites according to the approved schedule.',
                        'Record labour count, work completed, ongoing activities and site progress.',
                        'Take photographs and videos of all areas during every visit.',
                        'Document material deliveries, delivery challans, hidden work, snags and defects.',
                        'Complete site visit logs and applicable inspection checklists.',
                        'Submit daily site reports by 7:00 PM and weekly reports every Saturday.',
                        'Update project trackers with progress, pending materials, deliveries and outstanding issues.',
                        'Record measurements and quantities required for contractor and vendor billing.',
                        'Follow up with vendors regarding deliveries and with the office team regarding pending drawings and approvals.',
                        'Ensure the latest approved drawings are available at the site.',
                        'Record site meeting notes and circulate them to the relevant team members.',
                        'Escalate technical issues, safety concerns, client requests and execution discrepancies to the appropriate office team.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Diploma or degree in Civil Engineering, Interior Design or Architecture.',
                        'Basic understanding of architectural drawings, plans, elevations and ceiling layouts.',
                        'Proficiency in smartphone photography, WhatsApp and MS Excel or Google Sheets.',
                        'Strong documentation, reporting and follow-up skills.',
                        'Organised, punctual and professional communication with contractors, vendors and clients.',
                        'Own two-wheeler and valid driving licence.',
                        'Hindi and basic English communication skills; Marathi is an advantage.',
                    ],
                },
            ],
            apply: { text: 'Interested candidates can share their updated CV at', email: CAREERS_EMAIL, phone: '8962618553' },
        },
    },
    {
        title: 'Sr. Interior Designer',
        location: MUMBAI,
        type: 'Full-Time',
        department: 'Interior Design',
        description: 'We are seeking an experienced Senior Interior Designer to lead interior design projects from concept to execution, responsible for design development, client coordination, and ensuring project delivery according to design standards and timelines.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Location', 'One Lodha Place, Lower Parel (West)'],
                ['Working Days / Hours', 'Mon – Sat, 9:30 AM – 6:30 PM (only 4th Saturday off)'],
                ['Experience', '4 – 7 years'],
            ],
            about: ABOUT_COMPANY,
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Lead interior design projects from concept to execution.',
                        'Develop design concepts, layouts, and presentations for clients.',
                        'Prepare and review working drawings, furniture layouts, and detailed drawings.',
                        'Coordinate with architects, consultants, vendors, and contractors.',
                        'Conduct client meetings and presentations.',
                        'Monitor site progress and ensure design implementation.',
                        'Guide and mentor junior designers.',
                        'Manage project timelines, materials, and documentation.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Bachelor’s degree in Interior Design / Architecture.',
                        '4–7 years of professional experience in interior design projects.',
                    ],
                },
                {
                    heading: 'Skills Required',
                    points: [
                        'Proficiency in AutoCAD (mandatory) for preparing interior working drawings such as furniture layouts, ceiling layouts, flooring layouts, and electrical layouts.',
                        'Good understanding of space planning, furniture layouts, and interior detailing.',
                        'Knowledge of materials, finishes, furniture, lighting fixtures, and hardware used in interior projects.',
                        'Ability to prepare BOQs, material specifications, and vendor coordination.',
                        'Experience in site coordination and supervision for interior execution.',
                        'Strong coordination with vendors, contractors, and consultants.',
                        'Good communication and presentation skills.',
                    ],
                },
            ],
        },
    },
    {
        title: 'Jr. Interior Designer',
        location: MUMBAI,
        type: 'Full-Time',
        department: 'Interior Design',
        description: 'We are looking for a creative and detail-oriented Junior Interior Designer to assist in designing functional and aesthetically pleasing interior spaces, supporting the design team in preparing drawings, presentations, and coordinating with project teams.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Location', 'One Lodha Place, Lower Parel (West)'],
                ['Working Days / Hours', 'Mon – Sat, 9:30 AM – 6:30 PM (only 4th Saturday off)'],
                ['Experience', '1 – 3 years'],
            ],
            about: ABOUT_COMPANY,
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Assist in developing interior design concepts and layouts.',
                        'Prepare 2D drawings, layouts, and working drawings using AutoCAD.',
                        'Create 3D models and presentations using SketchUp or other visualization software.',
                        'Prepare material boards, mood boards, and presentations.',
                        'Coordinate with architects, consultants, and vendors.',
                        'Assist in site visits and project coordination when required.',
                        'Update drawings based on client feedback and design revisions.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Bachelor’s degree / Diploma in Interior Design.',
                        '1–3 years of experience.',
                    ],
                },
                {
                    heading: 'Skills Required',
                    points: [
                        'Proficiency in AutoCAD (mandatory).',
                        'Knowledge of SketchUp and other 3D/rendering tools.',
                        'Working knowledge of Photoshop for presentation and rendering touch-ups.',
                        'Comfortable with MS Office (Word, Excel, PowerPoint).',
                        'Familiarity with AI tools for design and presentation support.',
                        'Proficiency with other presentation software as needed.',
                        'Basic understanding of materials, furniture, and finishes.',
                    ],
                },
            ],
        },
    },
    {
        title: 'Junior Architect',
        location: MUMBAI,
        type: 'Full-Time',
        department: 'Architecture',
        description: 'We are looking for a creative and detail-oriented Junior Architect to assist in the design, planning, and execution of architectural projects, working closely with senior architects and project teams to develop drawings, presentations, and project documentation.',
        details: {
            facts: [
                ['Company', 'UDS Architects LLP'],
                ['Location', 'One Lodha Place, Lower Parel (West)'],
                ['Working Days / Hours', 'Mon – Sat, 9:30 AM – 6:30 PM (only 4th Saturday off)'],
                ['Experience', '1 – 3 years'],
            ],
            about: ABOUT_COMPANY,
            sections: [
                {
                    heading: 'Key Responsibilities',
                    points: [
                        'Assist in preparing architectural drawings, layouts, plans, sections, and elevations.',
                        'Develop 2D drawings and 3D models using software such as AutoCAD, SketchUp, or Revit.',
                        'Support the design development process from concept to construction documentation.',
                        'Prepare presentation drawings and client submission materials.',
                        'Coordinate with structural, MEP, and other consultants during project development.',
                        'Conduct site visits and assist in site coordination when required.',
                        'Ensure drawings comply with local building codes, by-laws, and project requirements.',
                        'Update drawings based on design changes, client feedback, and site conditions.',
                        'Maintain proper project documentation and drawing records.',
                    ],
                },
                {
                    heading: 'Requirements & Skills',
                    points: [
                        'Bachelor’s degree in Architecture (B.Arch) from a recognized university.',
                        '1–3 years of experience in an architecture or design firm.',
                        'Internship experience in architectural practice is preferred.',
                    ],
                },
                {
                    heading: 'Skills Required',
                    points: [
                        'Proficiency in AutoCAD (mandatory).',
                        'Knowledge of SketchUp and other 3D visualization tools.',
                        'Working knowledge of Photoshop for presentation and rendering touch-ups.',
                        'Comfortable with MS Office (Word, Excel, PowerPoint).',
                        'Familiarity with AI tools for design and presentation support.',
                        'Proficiency with other presentation software as needed.',
                        'Basic understanding of construction drawings and detailing.',
                        'Strong attention to detail and design sensibility.',
                    ],
                },
            ],
        },
    },
]
