import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import './ProjectDetail.css'

// Import images
import productImg1 from '../../assets/images/VIEWS/5541-11-AR-3D-DAY S-5.jpg'
import productImg2 from '../../assets/images/VIEWS/5541-11-AR-3D-DAY S-7.jpg'
import productImg3 from '../../assets/images/VIEWS/5541-11-AR-3D-DAY S-8.jpg'
import productImg4 from '../../assets/images/VIEWS/5541-11-AR-3D-DAY S-9 BRD.jpg'
import productImg5 from '../../assets/images/VIEWS/AMINETY FLOOR/cam 1.jpg'
import productImg6 from '../../assets/images/VIEWS/AMINETY FLOOR/GYM/cam 1.jpg'
import galleryImg1 from '../../assets/images/VIEWS/INTERIOR VIEW/FORMAL LIVING ROOM.JPG'
import galleryImg2 from '../../assets/images/VIEWS/INTERIOR VIEW/DINNING.JPG'
import galleryImg3 from '../../assets/images/VIEWS/INTERIOR VIEW/INFORMAL LIVING.JPG'
import galleryImg4 from '../../assets/images/VIEWS/AMINETY FLOOR/BANQUET HALL/cam 1.jpg'
import galleryImg5 from '../../assets/images/VIEWS/AMINETY FLOOR/LOBBY VIEW/cam 1.jpg'
import galleryImg6 from '../../assets/images/268A9616-HDR.jpg'

gsap.registerPlugin(ScrollTrigger)

// PROJECT DATA
const PROJECTS_DATA = {
    'blowhot': {
        name: 'BLOWHOT',
        subtitle: 'COMMERCIAL',
        location: 'Estepona, Spain',
        year: '2024',
        category: 'Commercial Showroom & Premium Duplex Apartments',
        description: 'Blowhot is a landmark commercial project designed for modern businesses to thrive in Estepona\'s most dynamic growth corridor. This tallest building powered by modern e-Technology offers well-planned commercial showrooms and premium duplex apartments that blend functionality with sophistication. The development spans across multiple floors, featuring double-height commercial spaces with expansive glass facades that maximize natural light and street visibility. Each showroom is designed with flexible layouts to accommodate diverse business needs, from luxury retail to corporate offices.',
        aboutText: 'Located in the heart of Estepona\'s prime business district, Blowhot provides unmatched connectivity and visibility, making it an ideal choice for startups, retail ventures, and luxury living. With its strategic location just minutes from major highways, international schools, and shopping districts, this development offers the perfect blend of convenience and prestige. The premium duplex apartments feature contemporary European design, high ceilings, floor-to-ceiling windows, and private terraces with panoramic city views. Residents and businesses enjoy access to a rooftop lounge, business center, state-of-the-art fitness facilities, and 24/7 concierge services. With its contemporary architecture, sustainable building practices, and world-class amenities, Blowhot is poised to become a thriving hub for enterprises and residents looking to elevate their presence and lifestyle.',
        heroImg: productImg1,
        specs: [
            { label: 'TYPE', value: 'COMMERCIAL SHOWROOMS & DUPLEX APARTMENTS' },
            { label: 'BATHROOMS', value: 'AVAILABLE ON EACH FLOOR' },
            { label: 'SUPER BUILT-UP AREA', value: 'SHOWROOMS: 2,200 SQ. FT. | APARTMENTS: 1,500-2,500 SQ. FT.' },
            { label: 'PARKING', value: '2 BASEMENT PARKING + 1 PODIUM PARKING' },
            { label: 'ELEVATOR', value: 'HIGH-SPEED ELEVATORS WITH ARD' },
            { label: 'WI-FI', value: 'WI-FI IN COMMON AREAS' },
        ],
        gallery: [galleryImg1, galleryImg2, galleryImg3, galleryImg4, galleryImg5, galleryImg6],
        features: [
            'PREMIUM COMMERCIAL SHOWROOMS',
            'DOUBLE-HEIGHT UNITS WITH WIDE FRONTAGE',
            'GRAND ENTRANCE WITH MODERN FAÇADE',
            'AMPLE PARKING WITH VISITOR PARKING',
            'HIGH-SPEED ELEVATORS WITH ARD',
            'DEDICATED SECURITY CABIN & CCTV',
            '24X7 POWER BACKUP FOR COMMON AREAS',
            'EV CHARGING POINTS IN PARKING',
            'FIRE FIGHTING & SPRINKLER SYSTEMS',
            'RAINWATER HARVESTING SYSTEM',
            'MODERN BUILDING MANAGEMENT SYSTEM',
            'PRIME LOCATION WITH HIGH FOOTFALL',
        ],
    },
    'urban-hub': {
        name: 'URBAN HUB',
        subtitle: 'TOWER',
        location: 'Dubai, UAE',
        year: '2024',
        category: 'Commercial Showroom & Premium Offices',
        description: 'Urban Hub is an iconic tower development in Dubai\'s bustling commercial district, redefining the standards of modern business architecture. This prestigious project features premium commercial showrooms on the lower floors and sophisticated office spaces on the upper levels, all equipped with state-of-the-art infrastructure and cutting-edge technology. The tower\'s distinctive glass and steel facade creates a striking presence on the Dubai skyline, while its intelligent building management systems ensure optimal energy efficiency and comfort. Each showroom offers high-visibility street frontage with expansive display areas, perfect for luxury brands and flagship stores. The office spaces are designed with contemporary open-plan layouts, collaborative zones, private meeting rooms, and executive suites.',
        aboutText: 'Strategically positioned in Dubai\'s prime business zone, Urban Hub offers unparalleled access to major business hubs, Dubai International Financial Centre (DIFC), shopping districts, and transport links including metro stations. The tower combines cutting-edge sustainable architecture with world-class amenities to create an inspiring environment for businesses and professionals. Premium features include high-speed elevators with destination control technology, multi-level underground parking with valet services, rooftop helipad access, executive business lounge, international conference facilities, fine dining restaurants, and retail arcade. The building incorporates smart building automation, advanced security systems with facial recognition, and backup power infrastructure. With LEED Gold certification, premium finishes throughout, and stunning views of the Dubai skyline and Arabian Gulf, Urban Hub represents the pinnacle of commercial real estate in the region.',
        heroImg: productImg2,
        specs: [
            { label: 'TYPE', value: 'COMMERCIAL SHOWROOMS & OFFICES' },
            { label: 'BATHROOMS', value: 'PREMIUM FACILITIES ON EACH FLOOR' },
            { label: 'SUPER BUILT-UP AREA', value: 'SHOWROOMS: 2,500 SQ. FT. | OFFICES: 800-1,200 SQ. FT.' },
            { label: 'PARKING', value: '3 BASEMENT LEVELS + VALET PARKING' },
            { label: 'ELEVATOR', value: 'EXPRESS ELEVATORS WITH DESTINATION CONTROL' },
            { label: 'WI-FI', value: 'HIGH-SPEED WI-FI THROUGHOUT' },
        ],
        gallery: [galleryImg2, galleryImg3, galleryImg4, galleryImg5, galleryImg6, galleryImg1],
        features: [
            'ICONIC TOWER DESIGN',
            'PREMIUM COMMERCIAL SPACES',
            'SMART BUILDING TECHNOLOGY',
            'MULTI-LEVEL PARKING',
            'EXPRESS ELEVATORS',
            '24X7 SECURITY & SURVEILLANCE',
            'BACKUP POWER SYSTEMS',
            'SUSTAINABLE DESIGN FEATURES',
            'ADVANCED FIRE SAFETY',
            'RAINWATER MANAGEMENT',
            'BUILDING AUTOMATION SYSTEM',
            'PRIME DUBAI LOCATION',
        ],
    },
    'nordic': {
        name: 'NORDIC',
        subtitle: 'PENTHOUSE',
        location: 'Stockholm, Sweden',
        year: '2023',
        category: 'Commercial Showroom & Premium 4 BHK Apartments',
        description: 'Nordic brings Scandinavian design excellence to Stockholm with its perfect blend of commercial showrooms and premium 4 BHK duplex apartments. This architectural masterpiece embodies minimalist elegance with functional sophistication, featuring clean lines, natural materials, and an abundance of natural light. The commercial spaces on the ground floor offer direct street access with large floor-to-ceiling windows, ideal for design boutiques, galleries, and premium retail establishments. The residential apartments above showcase the finest in Scandinavian living, with spacious layouts ranging from 2,200 to 3,000 square feet, featuring oak hardwood flooring, marble accents, designer Italian kitchens, and spa-inspired bathrooms with underfloor heating.',
        aboutText: 'Situated in Stockholm\'s vibrant cultural district, Nordic offers residents and businesses a perfect balance of modern aesthetics and timeless Scandinavian charm, just minutes from museums, theaters, waterfront promenades, and the city center. With emphasis on natural light, sustainable materials, and open spaces, Nordic redefines urban living. Each 4 BHK apartment features floor-to-ceiling windows that frame stunning city or waterfront views, private balconies or terraces, smart home integration with energy monitoring, and custom-designed storage solutions. The building includes premium amenities such as a rooftop terrace with panoramic views, traditional Swedish sauna and wellness area, modern fitness center, bike storage with repair station, and secure underground parking. Built with eco-friendly materials and energy-efficient systems including solar panels, heat recovery ventilation, and triple-glazed windows, Nordic has achieved the highest environmental certification. Residents enjoy access to a landscaped courtyard garden, co-working lounge, and guest suites for visitors.',
        heroImg: productImg3,
        specs: [
            { label: 'TYPE', value: 'COMMERCIAL SHOWROOMS & 4 BHK APARTMENTS' },
            { label: 'BATHROOMS', value: '3-4 PREMIUM BATHROOMS PER APARTMENT' },
            { label: 'SUPER BUILT-UP AREA', value: 'SHOWROOMS: 1,800 SQ. FT. | APARTMENTS: 2,200-3,000 SQ. FT.' },
            { label: 'PARKING', value: 'UNDERGROUND PARKING + BIKE STORAGE' },
            { label: 'ELEVATOR', value: 'MODERN ELEVATORS WITH ENERGY RECOVERY' },
            { label: 'HEATING', value: 'UNDERFLOOR HEATING SYSTEM' },
        ],
        gallery: [galleryImg3, galleryImg4, galleryImg5, galleryImg6, galleryImg1, galleryImg2],
        features: [
            'SCANDINAVIAN DESIGN EXCELLENCE',
            'PREMIUM 4 BHK LAYOUTS',
            'FLOOR-TO-CEILING WINDOWS',
            'SUSTAINABLE MATERIALS',
            'ENERGY-EFFICIENT SYSTEMS',
            'ROOFTOP TERRACE',
            'SAUNA & WELLNESS AREA',
            'BIKE-FRIENDLY INFRASTRUCTURE',
            'SMART HOME READY',
            'ECO-FRIENDLY FEATURES',
            'COMMUNITY SPACES',
            'PRIME STOCKHOLM LOCATION',
        ],
    },
    'sahil-elegant': {
        name: 'SAHIL ELEGANT',
        subtitle: 'RESIDENCE',
        location: 'Warsaw, Poland',
        year: '2023',
        category: 'Premium 4 BHK Residential Commercial Project',
        description: 'Sahil Elegant is a premium residential-commercial project in Warsaw featuring sophisticated 4 BHK residences with contemporary European architecture and modern amenities. This exclusive development combines residential luxury with commercial convenience in Warsaw\'s most desirable neighborhood. Each residence is meticulously designed with spacious layouts ranging from 2,500 to 3,200 square feet, featuring high ceilings, premium marble and hardwood finishes, designer modular kitchens with imported appliances, and luxurious bathrooms with rain showers and soaking tubs. The apartments offer private balconies with glass railings, providing unobstructed views of the city skyline and surrounding parklands. The ground floor houses carefully curated commercial spaces including gourmet cafes, boutique stores, and wellness centers.',
        aboutText: 'Located in Warsaw\'s upscale Mokotów district, Sahil Elegant combines residential luxury with commercial convenience, surrounded by international schools, embassies, fine dining restaurants, and cultural landmarks. The project offers spacious layouts with flexible room configurations, premium finishes including Italian marble, German sanitaryware, and imported lighting fixtures, and a lifestyle that reflects modern European elegance and comfort. Residents enjoy exclusive access to world-class amenities including a grand double-height entrance lobby with 24/7 concierge, private elevator access for each residence, rooftop infinity pool with sun deck, fully equipped fitness center with personal training services, spa and wellness center, landscaped garden with walking trails, children\'s play area and daycare, multi-purpose banquet hall for events, business center with conference rooms, indoor games room, and temperature-controlled wine cellar. The development features advanced security with video door phones, CCTV surveillance, and biometric access, smart home automation for lighting, climate, and entertainment, and eco-friendly features like rainwater harvesting and solar-powered common areas. With basement parking providing two covered spots per residence plus visitor parking, EV charging stations, and dedicated storage units, Sahil Elegant offers the ultimate in luxury urban living.',
        heroImg: productImg4,
        specs: [
            { label: 'TYPE', value: 'PREMIUM 4 BHK RESIDENCES' },
            { label: 'BATHROOMS', value: '4 DESIGNER BATHROOMS' },
            { label: 'SUPER BUILT-UP AREA', value: 'APARTMENTS: 2,500-3,200 SQ. FT.' },
            { label: 'PARKING', value: '2 COVERED PARKING SPOTS PER UNIT' },
            { label: 'ELEVATOR', value: 'PRIVATE ELEVATOR ACCESS' },
            { label: 'BALCONY', value: 'SPACIOUS BALCONIES WITH CITY VIEWS' },
        ],
        gallery: [galleryImg4, galleryImg5, galleryImg6, galleryImg1, galleryImg2, galleryImg3],
        features: [
            'PREMIUM 4 BHK RESIDENCES',
            'CONTEMPORARY ARCHITECTURE',
            'DESIGNER INTERIORS',
            'PRIVATE ELEVATOR ACCESS',
            'SPACIOUS LAYOUTS',
            'MODULAR KITCHEN',
            'HOME AUTOMATION',
            'LANDSCAPED GARDENS',
            'CLUBHOUSE & GYM',
            'CHILDREN\'S PLAY AREA',
            '24X7 SECURITY',
            'PRIME WARSAW LOCATION',
        ],
    },
    'riverfront': {
        name: 'RIVERFRONT',
        subtitle: 'TOWERS',
        location: 'London, UK',
        year: '2023',
        category: 'Commercial Showroom & Premium Offices',
        description: 'Riverfront Towers offers a prestigious address in London with commercial showrooms and premium office spaces featuring panoramic river views and luxury amenities. This landmark twin-tower development stands majestically along the Thames, offering unobstructed views of the iconic river, London Bridge, and the historic city skyline. The towers feature contemporary glass architecture with bronze-tinted curtain walls that reflect the changing moods of the Thames. Commercial showrooms occupy the lower floors with double-height ceilings up to 20 feet, providing impressive display spaces for luxury brands, automotive showrooms, and flagship stores. Each showroom benefits from direct riverside access and prominent visibility from the Thames Path. The premium office spaces span floors 5 through 25, offering flexible layouts from 1,000 to 5,000 square feet with options for customization, floor-to-ceiling windows providing 270-degree views, raised access flooring for cable management, and suspended ceilings with integrated lighting and climate control.',
        aboutText: 'Positioned along London\'s iconic riverside in the heart of the South Bank cultural quarter, Riverfront provides businesses with stunning Thames views and excellent connectivity, just minutes from London Bridge, Borough Market, Tate Modern, and the financial district. The towers feature world-class infrastructure including panoramic glass elevators offering spectacular river views during ascent, multi-level underground parking with 24/7 security and valet services, electric vehicle charging stations throughout the parking levels, and dedicated bicycle parking with shower facilities. Premium amenities include a riverside business lounge with private meeting pods, state-of-the-art conference facilities with video conferencing technology, executive boardrooms with river views, fine dining restaurant and café operated by Michelin-starred chefs, fitness center with personal trainers and yoga studio, rooftop terrace with landscaped gardens and outdoor seating, and riverside promenade with exclusive access for tenants. The development incorporates sustainable design with BREEAM Excellent certification, rainwater harvesting and greywater recycling systems, solar panels on rooftop generating renewable energy, high-efficiency HVAC systems with smart climate control, and extensive use of recycled and locally sourced materials. Technology features include building-wide high-speed fiber optic internet with 1Gbps connectivity, smart building management system with mobile app control, advanced security with facial recognition and biometric access, automated parking guidance system, and integrated audiovisual systems in all meeting spaces. Located in Central London with direct tube access, river taxi pier for Thames Clipper services, and minutes from major railway terminals, Riverfront Towers represents the pinnacle of commercial real estate, combining iconic architecture, sustainable practices, and unparalleled amenities in one of the world\'s most sought-after business addresses.',
        heroImg: productImg5,
        specs: [
            { label: 'TYPE', value: 'COMMERCIAL SHOWROOMS & OFFICES' },
            { label: 'BATHROOMS', value: 'PREMIUM FACILITIES' },
            { label: 'SUPER BUILT-UP AREA', value: 'SHOWROOMS: 3,000 SQ. FT. | OFFICES: 1,000-2,000 SQ. FT.' },
            { label: 'PARKING', value: 'MULTI-LEVEL UNDERGROUND PARKING' },
            { label: 'ELEVATOR', value: 'PANORAMIC ELEVATORS' },
            { label: 'VIEWS', value: 'RIVER & CITY VIEWS' },
        ],
        gallery: [galleryImg5, galleryImg6, galleryImg1, galleryImg2, galleryImg3, galleryImg4],
        features: [
            'PANORAMIC RIVER VIEWS',
            'PREMIUM COMMERCIAL SPACES',
            'WORLD-CLASS INFRASTRUCTURE',
            'MULTI-LEVEL PARKING',
            'PANORAMIC ELEVATORS',
            'CONCIERGE SERVICES',
            'BUSINESS LOUNGE',
            'CONFERENCE FACILITIES',
            'HIGH-SPEED INTERNET',
            'SUSTAINABLE DESIGN',
            'RIVERSIDE PROMENADE',
            'CENTRAL LONDON LOCATION',
        ],
    },
    'grove-residences': {
        name: 'GROVE RESIDENCES',
        subtitle: 'VILLAS',
        location: 'Barcelona, Spain',
        year: '2022',
        category: 'Commercial Showroom & Premium Villas',
        description: 'Grove Residences offers exclusive villas set in lush Mediterranean landscapes with commercial showrooms and luxury amenities in the heart of Barcelona. This prestigious gated community features only 24 ultra-luxury villas, each designed to embrace the Mediterranean lifestyle with contemporary architecture, expansive indoor-outdoor living spaces, and breathtaking views of the surrounding hills and sea. Built on generous plots ranging from 8,000 to 12,000 square feet, each villa offers 3,500 to 5,000 square feet of living space with 4-5 bedrooms, multiple living areas, and private recreational facilities. The architecture combines traditional Spanish elements with modern design, featuring whitewashed walls, terracotta roof tiles, exposed wooden beams, and floor-to-ceiling glass walls that blur the boundaries between interior and exterior spaces. Each villa includes private landscaped gardens designed by award-winning landscape architects, infinity swimming pools overlooking the valley, outdoor kitchens with BBQ and dining pavilions, and private guest houses.',
        aboutText: 'Nestled in Barcelona\'s serene Sant Cugat del Vallès outskirts, Grove Residences combines the tranquility of nature with urban convenience, just 20 minutes from Barcelona city center, international schools, golf courses, and beaches. The project features beautifully designed villas with private gardens, offering residents a perfect retreat from city life while maintaining easy access to all urban amenities. Each villa is equipped with spacious open-plan layouts with double-height ceilings in living areas, gourmet kitchens with premium Miele and Gaggenau appliances, wine cellars with climate control, home theaters with acoustic treatment, private gyms and spa rooms with saunas, master suites with walk-in closets and luxury bathrooms, and smart home systems controlling lighting, climate, security, and entertainment. The exclusive community amenities include a grand clubhouse with restaurant and lounge, Olympic-size swimming pool with poolside bar, tennis and padel courts with professional coaching available, fully equipped fitness center and yoga studio, children\'s playground and splash pool, landscaped walking and jogging trails through Mediterranean gardens, 24/7 gated security with patrol services, and concierge services for residents. Sustainability features include solar panels on each villa providing renewable energy, geothermal heating and cooling systems, rainwater harvesting for garden irrigation, greywater recycling systems, energy-efficient LED lighting throughout, and extensive use of locally sourced natural materials. Additional features include underground parking for 4+ vehicles per villa, electric vehicle charging infrastructure, private wine cellars and storage rooms, provision for home elevators, and pet-friendly community with dog parks. With its combination of privacy, luxury, Mediterranean charm, and proximity to Barcelona\'s cultural and business centers, Grove Residences offers an unparalleled villa living experience for discerning families and executives.',
        heroImg: productImg6,
        specs: [
            { label: 'TYPE', value: 'LUXURY VILLAS' },
            { label: 'BATHROOMS', value: '4-5 BATHROOMS PER VILLA' },
            { label: 'SUPER BUILT-UP AREA', value: 'VILLAS: 3,500-5,000 SQ. FT.' },
            { label: 'PARKING', value: 'PRIVATE GARAGE' },
            { label: 'GARDEN', value: 'PRIVATE LANDSCAPED GARDENS' },
            { label: 'POOL', value: 'PRIVATE SWIMMING POOL' },
        ],
        gallery: [galleryImg6, galleryImg1, galleryImg2, galleryImg3, galleryImg4, galleryImg5],
        features: [
            'LUXURY VILLA LIVING',
            'PRIVATE GARDENS',
            'SWIMMING POOLS',
            'MEDITERRANEAN ARCHITECTURE',
            'SPACIOUS LAYOUTS',
            'MODERN KITCHENS',
            'SMART HOME SYSTEMS',
            'GATED COMMUNITY',
            'CLUBHOUSE',
            '24X7 SECURITY',
            'LANDSCAPED PARKS',
            'BARCELONA LOCATION',
        ],
    },
}

/* ══════════════════════════════════════
   HERO SECTION
══════════════════════════════════════ */
function ProjectHero({ project }) {
    const heroRef = useRef(null)
    const imgRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(imgRef.current,
                { scale: 1.2 },
                {
                    scale: 1,
                    duration: 1.5,
                    ease: 'power3.out',
                }
            )

            gsap.fromTo(heroRef.current?.querySelectorAll('.pd-hero__text > *') ?? [],
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
            )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="pd-hero" ref={heroRef}>
            <div className="pd-hero__img-wrap">
                <img ref={imgRef} src={project.heroImg} alt={project.name} className="pd-hero__img" loading="eager" />
                <div className="pd-hero__overlay" />
            </div>

            <div className="pd-hero__content wrap">
                <Link to="/projects" className="pd-hero__back">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M10 6H2M6 10L2 6l4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    BACK TO PROJECTS
                </Link>

                <div className="pd-hero__text">
                    <span className="small-label">{project.category}</span>
                    <h1 className="pd-hero__title">{project.name}</h1>
                    <p className="pd-hero__subtitle">{project.subtitle}</p>
                    <div className="pd-hero__meta">
                        <span className="pd-hero__location">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M7 1.5c-2.2 0-4 1.8-4 4 0 3.3 4 7.5 4 7.5s4-4.2 4-7.5c0-2.2-1.8-4-4-4zm0 5.5c-.8 0-1.5-.7-1.5-1.5S6.2 4 7 4s1.5.7 1.5 1.5S7.8 7 7 7z" fill="currentColor" />
                            </svg>
                            {project.location}
                        </span>
                        <span className="pd-hero__year">{project.year}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   ABOUT SECTION
══════════════════════════════════════ */
function AboutSection({ project }) {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(sectionRef.current?.querySelectorAll('.pd-about__content > *') ?? [],
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="pd-about" ref={sectionRef}>
            <div className="wrap">
                <div className="pd-about__content">
                    <h2 className="pd-about__title">ABOUT THIS PROPERTY</h2>
                    <p className="pd-about__desc">{project.description}</p>
                    <p className="pd-about__desc">{project.aboutText}</p>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   SPECS SECTION
══════════════════════════════════════ */
function SpecsSection({ specs }) {
    const sectionRef = useRef(null)
    const cardsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((el, i) => {
                if (!el) return

                // Card reveal animation
                gsap.fromTo(el,
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        delay: (i % 3) * 0.1,
                        scrollTrigger: { trigger: el, start: 'top 85%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="pd-specs" ref={sectionRef}>
            <div className="wrap">
                <h2 className="pd-specs__title">PROPERTY OVERVIEW</h2>
                <div className="pd-specs__grid">
                    {specs.map((spec, i) => (
                        <div key={i} className="pd-spec-card" ref={el => { cardsRef.current[i] = el }}>
                            <span className="pd-spec-card__label">{spec.label}</span>
                            <p className="pd-spec-card__value">{spec.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   GALLERY SECTION - SLIDER
══════════════════════════════════════ */
function GallerySection({ gallery }) {
    const sectionRef = useRef(null)
    const sliderRef = useRef(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)

    // Auto scroll
    useEffect(() => {
        if (!isAutoPlaying) return

        const interval = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % gallery.length)
        }, 4000)

        return () => clearInterval(interval)
    }, [isAutoPlaying, gallery.length])

    // Scroll to index
    useEffect(() => {
        if (!sliderRef.current) return
        const slider = sliderRef.current
        const itemWidth = slider.querySelector('.pd-gallery__item')?.offsetWidth || 0
        const gap = 32
        slider.scrollTo({
            left: currentIndex * (itemWidth + gap),
            behavior: 'smooth'
        })
    }, [currentIndex])

    // GSAP animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(sectionRef.current?.querySelectorAll('.pd-gallery__item') ?? [],
                { opacity: 0, scale: 0.9 },
                {
                    opacity: 1, scale: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const handlePrev = () => {
        setIsAutoPlaying(false)
        setCurrentIndex(prev => (prev - 1 + gallery.length) % gallery.length)
    }

    const handleNext = () => {
        setIsAutoPlaying(false)
        setCurrentIndex(prev => (prev + 1) % gallery.length)
    }

    return (
        <section className="pd-gallery" ref={sectionRef}>
            <div className="wrap">
                <div className="pd-gallery__header">
                    <h2 className="pd-gallery__title">FROM OUR GALLERY</h2>
                    <div className="pd-gallery__controls">
                        <button
                            className="pd-gallery__arrow pd-gallery__arrow--prev"
                            onClick={handlePrev}
                            aria-label="Previous image"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M12 4L6 10l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <span className="pd-gallery__counter">
                            {String(currentIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                        </span>
                        <button
                            className="pd-gallery__arrow pd-gallery__arrow--next"
                            onClick={handleNext}
                            aria-label="Next image"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="pd-gallery__slider-wrap">
                    <div className="pd-gallery__slider" ref={sliderRef}>
                        {gallery.map((img, i) => (
                            <div key={i} className="pd-gallery__item">
                                <div className="pd-gallery__img-wrap">
                                    <img src={img} alt={`Gallery ${i + 1}`} loading="lazy" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pd-gallery__dots">
                    {gallery.map((_, i) => (
                        <button
                            key={i}
                            className={`pd-gallery__dot${i === currentIndex ? ' pd-gallery__dot--active' : ''}`}
                            onClick={() => {
                                setIsAutoPlaying(false)
                                setCurrentIndex(i)
                            }}
                            aria-label={`Go to image ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   FEATURES SECTION
══════════════════════════════════════ */
function FeaturesSection({ features }) {
    const sectionRef = useRef(null)
    const itemsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            itemsRef.current.forEach((el, i) => {
                if (!el) return

                // Card reveal animation
                gsap.fromTo(el,
                    { opacity: 0, x: -30 },
                    {
                        opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
                        delay: (i % 4) * 0.08,
                        scrollTrigger: { trigger: el, start: 'top 88%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="pd-features" ref={sectionRef}>
            <div className="wrap">
                <h2 className="pd-features__title">FEATURES & AMENITIES</h2>
                <div className="pd-features__grid">
                    {features.map((feature, i) => (
                        <div key={i} className="pd-feature-item" ref={el => { itemsRef.current[i] = el }}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="pd-feature-item__icon">
                                <path d="M13.5 4.5L6 12 2.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   STICKY REVEAL SECTION (From Home Page)
══════════════════════════════════════ */
function StickyRevealSection({ gallery, projectName, category }) {
    const sectionRef = useRef(null)
    const stickyRef = useRef(null)
    const titleRef = useRef(null)
    const imgRefs = useRef([])

    useEffect(() => {
        const mm = gsap.matchMedia()

        mm.add('(min-width: 1025px)', () => {
            const ctx = gsap.context(() => {
                ScrollTrigger.create({
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    pin: stickyRef.current,
                    pinSpacing: false,
                })

                imgRefs.current.forEach(ref => {
                    if (!ref) return
                    gsap.fromTo(ref,
                        { yPercent: -10 },
                        {
                            yPercent: 10, ease: 'none',
                            scrollTrigger: {
                                trigger: ref.parentElement,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: true,
                            },
                        }
                    )
                })

                const words = titleRef.current?.querySelectorAll('.sr-word')
                if (words?.length) {
                    words.forEach((word, i) => {
                        gsap.fromTo(word,
                            { color: 'rgba(23, 23, 23, 0.65)' },
                            {
                                color: 'rgba(0, 0, 0, 1)',
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: sectionRef.current,
                                    start: 'top top',
                                    end: 'bottom bottom',
                                    scrub: 2,
                                },
                            }
                        )
                    })
                }
            }, sectionRef)

            return () => ctx.revert()
        })

        mm.add('(max-width: 1024px)', () => {
            const words = titleRef.current?.querySelectorAll('.sr-word')
            if (words?.length) {
                gsap.set(words, { color: '#000000' })
            }
        })

        return () => mm.revert()
    }, [])

    // Key highlights for each project
    const highlights = {
        'BLOWHOT': ['Prime Location in Estepona', 'Modern e-Technology Building', 'Commercial Showrooms & Duplex Apartments'],
        'URBAN HUB': ['Iconic Tower in Dubai', 'LEED Gold Certified', 'Premium Offices & Retail'],
        'NORDIC': ['Scandinavian Design Excellence', 'Eco-Friendly Living', '4 BHK Premium Apartments'],
        'SAHIL ELEGANT': ['Luxury Residences in Warsaw', 'Smart Home Automation', 'World-Class Amenities'],
        'RIVERFRONT': ['Thames Riverside Location', 'Panoramic River Views', 'Premium Commercial Spaces'],
        'GROVE RESIDENCES': ['Exclusive Villa Community', 'Mediterranean Lifestyle', 'Private Gardens & Pools'],
    }

    const projectHighlights = highlights[projectName] || []

    return (
        <section className="sticky-reveal" ref={sectionRef}>
            <div className="sticky-reveal__sticky" ref={stickyRef}>
                <div className="sticky-reveal__title" ref={titleRef}>
                    <span className="sr-word">{projectName}</span>
                </div>
                <div className="sticky-reveal__sub">
                    <span>{category}</span>
                </div>

                {projectHighlights.length > 0 && (
                    <div className="sticky-reveal__highlights">
                        {projectHighlights.map((highlight, i) => (
                            <div key={i} className="sr-highlight">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M13.5 4.5L6 12 2.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>{highlight}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="sticky-reveal__images">
                {gallery.map((img, i) => (
                    <div key={i} className="sticky-reveal__img-block">
                        <div className="sticky-reveal__img-frame">
                            <img ref={el => { imgRefs.current[i] = el }} src={img} alt={`${projectName} ${i + 1}`} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   CTA SECTION
══════════════════════════════════════ */
function CTASection({ projectName }) {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(sectionRef.current?.querySelectorAll('.pd-cta__content > *') ?? [],
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="pd-cta" ref={sectionRef}>
            <div className="wrap">
                <div className="pd-cta__content">
                    <h2 className="pd-cta__title">INTERESTED IN {projectName}?</h2>
                    <p className="pd-cta__text">Get in touch with our team to learn more about this property and schedule a visit.</p>
                    <Link to="/contact" className="pd-cta__btn">
                        CONTACT US
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
export default function ProjectDetail() {
    const { slug } = useParams()
    const project = PROJECTS_DATA[slug]

    if (!project) {
        return (
            <PageTransition>
                <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '85px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h1>PROJECT NOT FOUND</h1>
                        <Link to="/projects" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Projects</Link>
                    </div>
                </div>
                <Footer />
            </PageTransition>
        )
    }

    return (
        <PageTransition>
            <ProjectHero project={project} />
            <StickyRevealSection
                gallery={project.gallery}
                projectName={project.name}
                category={project.category}
            />
            {/* <AboutSection project={project} />
            <SpecsSection specs={project.specs} />
            <GallerySection gallery={project.gallery} />
            <FeaturesSection features={project.features} /> */}
            <CTASection projectName={project.name} />
            <Footer />
        </PageTransition>
    )
}
