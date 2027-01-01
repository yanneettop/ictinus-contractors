import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { AREAS_PATH, AREAS_SEO } from '../components/areasData'
import { PLUMSTEAD_IMAGES, PLUMSTEAD_PATH } from '../components/plumsteadProject'
import { useSEO } from '../hooks/useSEO'
import { trackServiceCtaClick } from '../utils/tracking'

const services = [
  { title: 'Property refurbishment', url: '/services/property-refurbishment-extensions', text: 'Coordinate room upgrades, surface preparation, flooring, decorating and finishing as one practical scope of work.' },
  { title: 'Painting & decorating', url: '/services/painting-and-decorating', text: 'Refresh walls, ceilings and woodwork, from one room to a full home, with the right preparation before painting.' },
  { title: 'Bathroom renovation', url: '/services/bathroom-fitting', text: 'Plan bathroom fitting, tiling, waterproofing and the finishing details needed for everyday use.' },
]
const projects = [
  { title: 'East London home refurbishment', url: '/portfolio/complete-east-london-home-refurbishment', src: '/Portfolio/ictinus-property-refurbishment-london-finished-living-room-street-view.webp', alt: 'Finished East London living room after refurbishment', text: 'Interior decorating, flooring, bathroom finishing and woodwork.' },
  { title: 'Plumstead home refurbishment (SE18)', url: PLUMSTEAD_PATH, src: PLUMSTEAD_IMAGES.living.src, alt: PLUMSTEAD_IMAGES.living.alt, text: 'Decorating, radiator installation and careful period-property finishing.' },
  { title: 'East London bathroom renovation', url: '/portfolio/modern-walk-in-bathroom-renovation', src: '/Portfolio/bathroom-renovation-east-london-clean-handover-wide-shot.webp', alt: 'Completed East London walk-in shower and vanity', text: 'Waterproofing, modern tiling, walk-in shower and fitted storage.' },
]
const coverage = [
  { title: 'East London', areas: 'Stratford, Hackney, Shoreditch, Bethnal Green, Canary Wharf and Tower Hamlets.' },
  { title: 'South and South East London', areas: 'Greenwich, Plumstead, Southwark, Lewisham and Brixton.' },
  { title: 'Central, North and West London', areas: 'Central London, Islington, Camden, Kensington, Chelsea and Fulham.' },
]
const heading = "font-['Cormorant_Garamond'] text-3xl font-semibold leading-tight text-[#1C1714] sm:text-4xl"
const body = "font-['Source_Serif_4'] text-base leading-relaxed text-[#5A5048]"
const linkStyle = "font-['Source_Serif_4'] font-semibold text-[#8B6C2C] underline underline-offset-4 hover:text-[#1C1714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D2A]"

export default function AreasPage() {
  useSEO({ ...AREAS_SEO, canonical: 'https://www.ictinuscontractors.co.uk' + AREAS_PATH, ogTitle: AREAS_SEO.title, ogDescription: AREAS_SEO.description })
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Nav />
      <main id="main-content">
        <header className="bg-[#1C1714] px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="mb-5 font-['Plus_Jakarta_Sans'] text-sm text-[#D4AF37]"><Link to="/" className="underline underline-offset-4">Home</Link> / Areas we cover</nav>
            <h1 className="max-w-3xl font-['Cormorant_Garamond'] text-4xl font-semibold leading-tight text-white sm:text-5xl">Areas We Cover Across London</h1>
            <p className="mt-5 max-w-2xl font-['Source_Serif_4'] text-lg leading-relaxed text-[#D8CEC3]">Based in East London, Ictinus Contractors works with homeowners, landlords and property clients across London on refurbishment, painting and decorating, bathroom renovations and finishing work.</p>
            <Link to="/contact#quote" onClick={() => trackServiceCtaClick({ cta_label: 'Request a Quote', target_path: '/contact#quote', service_name: 'Areas we cover' })} className="mt-7 inline-block rounded-lg bg-gradient-gold px-6 py-3 font-['Source_Serif_4'] font-semibold text-[#1C1714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]">Request a Quote</Link>
          </div>
        </header>
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className={heading}>Local coverage, London-wide service</h2>
            <p className={body + ' mt-4 max-w-3xl'}>Whether you are updating a flat in East London or planning a house refurbishment elsewhere in the city, send us your postcode and project details. We will confirm our availability and review the best approach to your property.</p>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {coverage.map(({ title, areas }) => <article key={title} className="rounded-lg border border-[#D4AF37]/25 bg-white p-5"><h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#1C1714]">{title}</h3><p className={body + ' mt-2'}>{areas}</p></article>)}
            </div>
            <p className={body + ' mt-5'}>Not listed here? We cover other London boroughs too. <Link to="/contact#quote" className={linkStyle}>Ask about your postcode</Link>.</p>
          </div>
        </section>
        <section className="bg-[#EEE8DC] px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className={heading}>Services for your property</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {services.map(({ title, url, text }) => <article key={url} className="rounded-lg border border-[#D4AF37]/25 bg-[#FAF9F6] p-5"><h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#1C1714]"><Link to={url} className="hover:underline">{title}</Link></h3><p className={body + ' mt-2'}>{text}</p><Link to={url} className={linkStyle + ' mt-4 inline-block'}>Explore {title.toLowerCase()}</Link></article>)}
            </div>
            <Link to="/services" className={linkStyle + ' mt-5 inline-block'}>See all refurbishment and finishing services</Link>
          </div>
        </section>
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className={heading}>Completed projects in and around East London</h2>
            <p className={body + ' mt-3'}>See real examples of our preparation, workmanship and finishing, with photographs from completed projects.</p>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {projects.map(({ title, url, src, alt, text }) => <article key={url} className="overflow-hidden rounded-lg border border-[#D4AF37]/25 bg-white"><Link to={url} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B08D2A]"><img src={src} alt={alt} loading="lazy" decoding="async" width="600" height="400" className="aspect-[3/2] w-full object-cover" /></Link><div className="p-5"><h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#1C1714]"><Link to={url} className="hover:underline">{title}</Link></h3><p className={body + ' mt-2'}>{text}</p><Link to={url} className={linkStyle + ' mt-4 inline-block'}>View project</Link></div></article>)}
            </div>
          </div>
        </section>
        <section className="bg-[#F5F0E6] px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className={heading}>Planning work at your property?</h2>
            <p className={body + ' mt-4 max-w-3xl'}>For a useful first quote, include the postcode, type of property, rooms or surfaces involved, preferred timing and any photos. If access, parking or building-management restrictions may affect the work, let us know early so we can plan accordingly.</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link to="/contact#quote" onClick={() => trackServiceCtaClick({ cta_label: 'Request a Quote', target_path: '/contact#quote', service_name: 'Areas we cover' })} className="rounded-lg bg-gradient-gold px-6 py-3 font-['Source_Serif_4'] font-semibold text-[#1C1714]">Request a Quote</Link>
              <a href="tel:07586480417" data-link-location="areas enquiry phone" className={linkStyle}>Call 07586 480417</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
