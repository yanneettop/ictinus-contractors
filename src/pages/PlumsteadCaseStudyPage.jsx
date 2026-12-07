import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import PortfolioGalleryModal from '../components/PortfolioGalleryModal'
import { PLUMSTEAD_PATH, PLUMSTEAD_TITLE, PLUMSTEAD_SEO_TITLE, PLUMSTEAD_DESCRIPTION, PLUMSTEAD_IMAGES as images, PLUMSTEAD_GALLERY } from '../components/plumsteadProject'
import { useSEO } from '../hooks/useSEO'
import { trackServiceCtaClick } from '../utils/tracking'

const origin = 'https://www.ictinuscontractors.co.uk'
const eyebrow = "font-['Plus_Jakarta_Sans'] text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#A88636]"
const body = "font-['Source_Serif_4'] text-[1rem] leading-[1.85] text-[#5A5048]"
const scope = [
  ['Preparation & painting', 'Preparation, priming and painting to walls and ceilings across the home, with particular care around edges and junctions.'],
  ['Coving & ceiling details', 'Coving and ceiling decoration, with clean white detailing to frame the rooms and complement the chosen wall colours.'],
  ['Woodwork & trims', 'Preparation and painting to skirtings, architraves, frames and window boards, plus the agreed additional skirting and boxing-in work.'],
  ['Stair & cupboard details', 'Colour-matched staircase paintwork, landing woodwork and the red cupboard finish, coordinated with the surrounding decoration.'],
  ['Radiator installation', 'New radiators and associated pipework, coordinated with the preparation, making good and decorating work.'],
  ['Final finishing', 'Remedial details around the fireplace and entrance, silicone where required and the final clean before handover.'],
]
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'BreadcrumbList', '@id': `${origin}${PLUMSTEAD_PATH}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${origin}/portfolio` },
      { '@type': 'ListItem', position: 3, name: PLUMSTEAD_TITLE, item: `${origin}${PLUMSTEAD_PATH}` },
    ] },
    { '@type': 'WebPage', '@id': `${origin}${PLUMSTEAD_PATH}#webpage`, url: `${origin}${PLUMSTEAD_PATH}`, name: PLUMSTEAD_TITLE, description: PLUMSTEAD_DESCRIPTION, inLanguage: 'en-GB', breadcrumb: { '@id': `${origin}${PLUMSTEAD_PATH}#breadcrumb` }, primaryImageOfPage: { '@type': 'ImageObject', url: `${origin}${images.living.src}`, width: images.living.width, height: images.living.height, caption: images.living.caption }, about: { '@type': 'CreativeWork', name: 'Plumstead home refurbishment and decorating project', locationCreated: { '@type': 'Place', name: 'Plumstead, SE18, London' }, creator: { '@type': 'Organization', name: 'Ictinus Contractors', url: `${origin}/` } } },
  ],
}

function Photo({ image, eager = false, className = '', portrait = false, fit = 'cover' }) {
  return <figure className={`overflow-hidden rounded-[16px] border border-[#D4AF37]/20 bg-[#FDFCF9] shadow-sm ${className}`}>
    <div className={portrait ? 'aspect-[4/5] overflow-hidden' : 'aspect-[4/3] overflow-hidden'}>
      <img src={image.src} srcSet={image.srcSet} sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw" alt={image.alt} width={image.width} height={image.height} loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} decoding="async" className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`} />
    </div>
    <figcaption className="px-5 py-4 font-['Source_Serif_4'] text-[0.86rem] leading-relaxed text-[#6B625A]">{image.caption}</figcaption>
  </figure>
}
function Heading({ label, title, children }) {
  return <div className="max-w-3xl">
    <p className={`mb-3 ${eyebrow}`}>{label}</p>
    <h2 className="font-['Cormorant_Garamond'] text-[2rem] font-semibold leading-[1.08] text-[#1C1714] sm:text-[2.55rem]">{title}</h2>
    {children && <div className={`mt-5 ${body}`}>{children}</div>}
  </div>
}
function QuoteLink({ label = 'Request a Similar Quote', className = '' }) {
  return <Link to="/contact#quote" onClick={() => trackServiceCtaClick({ cta_label: label, target_path: '/contact#quote' })} className={`inline-flex items-center justify-center rounded-lg bg-gradient-gold px-7 py-3.5 font-['Source_Serif_4'] text-[0.95rem] font-semibold text-[#1C1714] shadow-lg shadow-[#D4AF37]/15 transition-shadow hover:shadow-[#D4AF37]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${className}`}>{label}</Link>
}

export default function PlumsteadCaseStudyPage() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  useSEO({ title: PLUMSTEAD_SEO_TITLE, description: PLUMSTEAD_DESCRIPTION, canonical: `${origin}${PLUMSTEAD_PATH}`, ogImage: `${origin}${images.living.src}`, ogImageAlt: images.living.alt, ogImageWidth: images.living.width, ogImageHeight: images.living.height })
  return <div className="min-h-screen bg-[#FAF9F6]">
    <Nav />
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <section className="relative overflow-hidden bg-[#1C1714] px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(212,175,55,0.14),transparent_34%),linear-gradient(135deg,rgba(39,32,27,0.96),rgba(17,14,12,1))]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 font-['Plus_Jakarta_Sans'] text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-[#D4AF37]">
              <Link to="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><Link to="/portfolio" className="hover:text-white">Portfolio</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-[#D8CEC3]">Plumstead</span>
            </nav>
            <p className="font-['Plus_Jakarta_Sans'] text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#D4AF37]">Property Refurbishment <span aria-hidden="true" className="px-1">·</span> Plumstead, SE18</p>
            <h1 className="mt-5 font-['Cormorant_Garamond'] text-[2.7rem] font-semibold leading-[0.98] text-white sm:text-[4.15rem]">Plumstead Home<br className="hidden sm:block" /> Refurbishment<br className="hidden sm:block" /> &amp; Decorating</h1>
            <p className="mt-7 max-w-xl font-['Source_Serif_4'] text-[1.08rem] leading-[1.85] text-[#D8CEC3]">A coordinated interior refresh, bringing soft wall colours, crisp white woodwork, red staircase details and new radiators together across a South East London home.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['Interior painting', 'Coving & woodwork', 'Staircase details', 'Radiator installation'].map((badge) => <span key={badge} className="rounded-full border border-[#D4AF37]/25 bg-white/5 px-3.5 py-2 font-['Plus_Jakarta_Sans'] text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-[#E4C76A]">{badge}</span>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteLink />
              <button type="button" onClick={() => setGalleryOpen(true)} className="rounded-lg border border-[#D4AF37]/45 px-7 py-3.5 font-['Source_Serif_4'] text-[0.95rem] font-semibold text-white transition-colors hover:border-[#D4AF37] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]">View Gallery</button>
            </div>
          </div>
          <Photo image={images.living} eager className="shadow-[0_24px_70px_rgba(0,0,0,0.3)]" />
        </div>
      </section>

      <section aria-label="Project at a glance" className="border-b border-[#D4AF37]/20 bg-[#F3EEE6] px-4 py-6 sm:px-6 lg:px-8">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
          {[['Location', 'Plumstead, SE18'], ['Work', 'Decorating, finishing & radiators'], ['Focus', 'A consistent interior finish'], ['Handover', '3 December 2026']].map(([term, detail]) => <div key={term}><dt className={eyebrow}>{term}</dt><dd className="mt-2 font-['Source_Serif_4'] text-[0.95rem] text-[#1C1714]">{detail}</dd></div>)}
        </dl>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <Heading label="The brief" title="A joined-up finish from room to room">
              <p>This Plumstead project brought together preparation, <Link to="/services/painting-and-decorating" className="font-semibold text-[#8B6C2C] underline underline-offset-4">interior painting and decorating</Link>, coving, woodwork and the final finishing tasks needed to complete the agreed refurbishment.</p>
              <p className="mt-4">The aim was a home that felt connected: warm, understated wall colours, white ceilings and trims, and careful finishing around features such as the reception-room fireplace and hallway doorways.</p>
            </Heading>
            <p className={`mt-6 ${body}`}>Across the property, the small junctions mattered as much as the larger wall areas — where skirting meets plaster, where frames meet painted walls, and where coving meets the ceiling.</p>
          </div>
          <Photo image={images.fireplace} />
        </div>
      </section>

      <section className="bg-[#F3EEE6] px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="before-and-after">
        <div className="mx-auto max-w-6xl">
            <Heading label="Before & after" title="From preparation to the completed finish">
              <p>These views follow the work through the reception room, landing cupboard and entrance hall. Original finishes and preparation stages sit alongside photographs taken at handover.</p>
          </Heading>
          <div className="mt-10 space-y-14">
            {[
              { id: 'reception-comparison', title: 'A softer palette for the reception room', text: 'The red chimney breast and contrasting finishes gave way to a quieter wall colour, white detailing and a more balanced overall look.', before: images.before, after: images.living },
              { id: 'cupboard-comparison', title: 'The red landing cupboard', text: 'The open cupboard at preparation stage is shown alongside the completed panelled red door, with white architraves and the red stair balustrade tying the landing together.', before: images.cupboardBefore, after: images.cupboardAfter, portrait: true },
              { id: 'entrance-comparison', title: 'A finished entrance hall', text: 'Exposed surfaces around the entrance were brought into the wider decorating scheme. The handover view looks back through the hallway towards the front door.', before: images.hallBefore, after: images.hallAfter, portrait: true },
            ].map((story) => <article key={story.id} id={story.id}>
              <h3 className="font-['Cormorant_Garamond'] text-[1.8rem] font-semibold leading-tight text-[#1C1714] sm:text-[2.1rem]">{story.title}</h3>
              <p className={`mb-7 mt-3 max-w-3xl ${body}`}>{story.text}</p>
              <div className="grid items-start gap-5 md:grid-cols-2">
                {[story.before, story.after].map((image) => <div key={image.src}><p className={`mb-3 ${eyebrow}`}>{image.label}</p><Photo image={image} portrait={story.portrait} fit={story.portrait ? 'contain' : 'cover'} /></div>)}
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#1C1714] px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="staircase-and-landing">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 font-['Plus_Jakarta_Sans'] text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">Staircase & landing</p>
          <h2 className="font-['Cormorant_Garamond'] text-[2rem] font-semibold leading-[1.08] text-white sm:text-[2.55rem]">Red joinery brings the connecting spaces together</h2>
          <p className="mt-5 max-w-3xl font-['Source_Serif_4'] text-[1rem] leading-[1.85] text-[#D8CEC3]">The stair joinery, handrail and landing cupboard provide a rich red accent against the softer walls and white trims. Colour-matched paintwork and decoration around the stairwell carry the scheme between floors.</p>
          <div className="mt-9 grid items-start gap-6 md:grid-cols-2"><Photo image={images.stairs} /><Photo image={images.stairsDetail} /></div>
          <div className="mt-6 grid items-start gap-6 md:grid-cols-2"><Photo image={images.stairsUpper} portrait fit="contain" /><Photo image={images.landing} portrait fit="contain" /></div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Heading label="Scope of work" title="Preparation, decoration and the finishing details">
            <p>A consistent result depends on coordinating the work across each space. These were the main decorating and finishing elements of the project.</p>
          </Heading>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {scope.map(([title, text], index) => <article key={title} className="rounded-[14px] border border-[#D4AF37]/20 bg-[#FDFCF9] p-6 shadow-sm">
              <p aria-hidden="true" className="font-['Plus_Jakarta_Sans'] text-[0.68rem] font-semibold tracking-widest text-[#A88636]">0{index + 1}</p>
              <h3 className="mt-4 font-['Cormorant_Garamond'] text-[1.45rem] font-semibold leading-tight text-[#1C1714]">{title}</h3>
              <p className="mt-3 font-['Source_Serif_4'] text-[0.92rem] leading-[1.8] text-[#5A5048]">{text}</p>
            </article>)}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2"><Photo image={images.hall} portrait /><Photo image={images.coving} portrait /></div>
        </div>
      </section>

      <section className="bg-[#F3EEE6] px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="radiator-installation">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Photo image={images.radiatorDuring} portrait fit="contain" />
          <div>
            <Heading label="Radiator installation" title="New radiators, coordinated with the refurbishment">
              <p>Radiators and associated pipework were part of the agreed works. This photograph records the new white column radiator below the bay window during installation, with the windows protected and final making good still to follow.</p>
              <p className="mt-4">Fitting the radiators alongside the other work allowed the surrounding walls, skirting and decorating details to be finished as part of the same project.</p>
            </Heading>
            <p className={`mt-5 ${body}`}>For similar work, our <Link to="/services/plumbing" className="font-semibold text-[#8B6C2C] underline underline-offset-4">plumbing support for refurbishment projects</Link> can be discussed alongside the decorating and finishing scope.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8" id="preparation-and-room-finishes">
        <div className="mx-auto max-w-6xl">
          <Heading label="Preparation & room finishes" title="The work behind the finished rooms">
            <p>Preparation photographs show the surfaces before the final coats. Wider views of the bedrooms at handover show how wall colour, coving, white trims and the surrounding details come together across the home.</p>
          </Heading>
          <div className="mt-9 grid items-start gap-6 md:grid-cols-2"><Photo image={images.roomBefore} portrait fit="contain" /><Photo image={images.bedroomWide} portrait fit="contain" /></div>
        </div>
      </section>

      <section className="bg-[#F3EEE6] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Heading label="The completed work" title="A consistent finish beyond the reception room">
            <p>The same approach carried into the kitchen, bedrooms and connecting spaces: prepared surfaces, considered colour and clean woodwork details. The agreed works were completed and handed over on <time dateTime="2026-12-03">3 December 2026</time>.</p>
          </Heading>
          <div className="mt-9 grid items-start gap-6 md:grid-cols-[1.15fr_0.85fr]"><Photo image={images.kitchen} /><Photo image={images.bedroom} /></div>
          <div className="mt-8 text-center"><button type="button" onClick={() => setGalleryOpen(true)} className="rounded-lg border border-[#A88636]/50 px-7 py-3 font-['Source_Serif_4'] font-semibold text-[#8B6C2C] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A88636]">View all {PLUMSTEAD_GALLERY.length} project photographs</button></div>
        </div>
      </section>

      <section className="bg-[#1C1714] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 font-['Plus_Jakarta_Sans'] text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">Planning similar work?</p>
          <h2 className="font-['Cormorant_Garamond'] text-[2.2rem] font-semibold leading-tight text-white sm:text-[2.8rem]">Tell us about your home refurbishment</h2>
          <p className="mx-auto mb-8 mt-5 max-w-2xl font-['Source_Serif_4'] text-[1.03rem] leading-[1.85] text-[#D8CEC3]">For decorating or <Link to="/services/property-refurbishment-extensions" className="text-[#E4C76A] underline underline-offset-4">property refurbishment in London</Link>, send us your location, a few photographs and an outline of the work. We can discuss the scope and arrange the next step.</p>
          <QuoteLink label="Discuss Your Project" />
          <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 font-['Source_Serif_4'] text-[0.9rem] text-[#E4C76A]">
            <Link to="/services/finishing-carpentry" className="underline underline-offset-4 hover:text-white">Finishing carpentry</Link>
            <Link to="/portfolio" className="underline underline-offset-4 hover:text-white">Explore more projects</Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <AnimatePresence>{galleryOpen && <PortfolioGalleryModal images={PLUMSTEAD_GALLERY} title={PLUMSTEAD_TITLE} onClose={() => setGalleryOpen(false)} />}</AnimatePresence>
  </div>
}
