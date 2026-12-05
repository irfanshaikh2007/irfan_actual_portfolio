import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import PageHeading from '../components/PageHeading';

type ProjectCategory = 'client' | 'design';

interface ProjectItem {
  number: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  description: string;
  linkText: string;
  href: string;
  image?: string;
}

const showcaseProjects: ProjectItem[] = [
  {
    number: '01',
    title: 'Event Management Website',
    category: 'client',
    tags: ['React', 'TypeScript', 'Operations Dashboard', 'Booking System'],
    description: 'Venue and resource operations platform featuring an executive dashboard, live booking approvals, floor and resource utilization tracking, audit logs, and role-based admin controls.',
    linkText: 'Explore case study',
    href: '#contact',
    image: '/projects/event-management-website.jpg',
  },
  {
    number: '02',
    title: 'Ruh Al Oud — Perfumes & Ittars',
    category: 'client',
    tags: ['React', 'E-Commerce', 'Luxury UI', 'Storefront'],
    description: 'Luxury e-commerce storefront for authentic Arabian ittar oils and oud attars, featuring curated collections, interactive product highlights, wishlist, and cart flows.',
    linkText: 'Visit live site',
    href: 'https://ruh-al-oud-frontend.vercel.app',
    image: '/projects/ruh-al-oud.jpg',
  },
  {
    number: '03',
    title: 'Mehendi by Rabiaa',
    category: 'client',
    tags: ['React', 'Portfolio & Academy', 'Booking Flow', 'Responsive UI'],
    description: 'Professional mehendi artist and academy website featuring bridal, Arabic, traditional, and modern design showcases alongside demo class bookings.',
    linkText: 'Visit live site',
    href: 'https://mehendi-by-rabiaa.vercel.app',
    image: '/projects/mehendi-by-rabiaa.jpg',
  },
  {
    number: '04',
    title: 'Cake by Zainab',
    category: 'client',
    tags: ['React', 'Custom Bakery', 'Order Flow', 'Gallery UI'],
    description: 'Homemade custom cake storefront featuring signature cake collections, gallery showcase, customer reviews, and direct order booking.',
    linkText: 'Visit live site',
    href: 'https://cake-by-zainab.vercel.app',
    image: '/projects/cake-by-zainab.jpg',
  },
  {
    number: '05',
    title: 'MediAI',
    category: 'client',
    tags: ['React', 'AI Triage', 'Healthcare Tech', 'Live Telemetry'],
    description: 'Clinical intelligence platform connecting patients with verified specialist physicians, real-time diagnostic symptom reasoning, prescription digitization, and sub-5 second emergency telemetry dispatch.',
    linkText: 'Explore case study',
    href: '#contact',
    image: '/projects/medi-ai.jpg',
  },
  {
    number: '06',
    title: 'Football Portal — Inter College Championship',
    category: 'client',
    tags: ['React', 'Live Match Desk', 'Fixtures & Standings', 'Admin Portal'],
    description: 'Inter-college football tournament portal featuring live match updates, fixtures, team rosters, player stats, standings, top scorers, and admin management.',
    linkText: 'Visit live site',
    href: 'https://football.alliancecompanies.in',
    image: '/projects/football-portal.jpg',
  },
  {
    number: '07',
    title: 'Nike Clone Design',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'E-Commerce', 'Desktop Layout'],
    description: 'High-fidelity Figma UI/UX redesign of the Nike storefront featuring editorial hero banners, product showcase grids, navigation hierarchy, and responsive desktop frames.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/nike-clone-design.jpg',
  },
  {
    number: '08',
    title: 'OLA Clone',
    category: 'design',
    tags: ['Figma', 'Mobile UI', 'Onboarding Flow', 'Ride-Hailing App'],
    description: 'Mobile UI/UX design for the Ola ride-hailing app featuring splash branding, illustrated onboarding screens, and phone verification flows.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/ola-clone.jpg',
  },
  {
    number: '09',
    title: 'Snapdeal Clone',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'E-Commerce', 'Marketplace UI'],
    description: 'High-fidelity Figma marketplace design for Snapdeal featuring category sidebar navigation, promotional carousels, trending product cards, and quick login flows.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/snapdeal-clone.jpg',
  },
  {
    number: '10',
    title: 'Campus Website Design — Al-Hidayah Campus',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'Education Website', 'Landing Page'],
    description: 'Educational campus website design for Al-Hidayah Campus featuring an architectural hero banner, key institution metrics, academic programs overview, and admissions CTAs.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/campus-website-design.jpg',
  },
  {
    number: '11',
    title: 'Country Delight Design',
    category: 'design',
    tags: ['Figma', 'Mobile UI', 'Onboarding Flow', 'Delivery App'],
    description: 'Mobile UI/UX design for Country Delight featuring splash branding, illustrated farm-to-home onboarding screens, and phone sign-up flows.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/country-delight-design.jpg',
  },
  {
    number: '12',
    title: 'Gozoop Clone',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'Agency Website', 'Brand Showcase'],
    description: 'Creative agency UI/UX redesign for Gozoop featuring bold editorial typography, full-screen hero framing, services showcase, and interactive work grid.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/gozoop-clone.jpg',
  },
  {
    number: '13',
    title: 'redBus Clone',
    category: 'design',
    tags: ['Figma', 'Mobile UI', 'Customer Support Flow', 'Travel App'],
    description: 'Mobile UI/UX design for the redBus app featuring customer support screens, FAQ cards, categorized help topics, and bottom navigation.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/redbus-clone.jpg',
  },
  {
    number: '14',
    title: 'Raymond Clone',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'Corporate Website', 'Grid Layout'],
    description: 'Corporate website UI/UX redesign for Raymond Group featuring clean grid typography, featured realty & textile banners, and multi-section storytelling.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/raymond-clone.jpg',
  },
  {
    number: '15',
    title: 'Clinic Website Design — ClinXcel',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'Healthcare Website', 'Multi-Page UI'],
    description: 'Clinical research and healthcare training website design featuring About Us, Philosophy, Vision & Mission cards, and an interactive Contact Us page with map integration.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/clinic-website-design.jpg',
  },
  {
    number: '16',
    title: 'Client Traveling Website — Halal Travels Club',
    category: 'design',
    tags: ['Figma', 'UI/UX Design', 'Travel Platform', 'Tour Packages'],
    description: 'Client traveling website design for Halal Travels Club featuring destination discovery, curated tour packages, booking conditions, and Muslim-friendly travel experiences.',
    linkText: 'View Figma design',
    href: 'https://www.figma.com/design/PZbutuWDQhDdNY7cUojkyl/Nike-Snapdeal-Animation-Ola-Others?node-id=0-1&t=m0Nli3wICIys69qi-1',
    image: '/projects/traveling-website-client.jpg',
  },
];

const categoryLabels: Record<ProjectCategory, { number: string; label: string }> = {
  client: { number: '01', label: 'Client / Coded Projects' },
  design: { number: '02', label: 'UI/UX Designs' },
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('client');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = showcaseProjects.filter((p) => p.category === activeCategory);

  return (
    <article className="interior-page projects-section" id="projects" aria-labelledby="projects-title">
      <PageHeading
        index="01"
        eyebrow="SELECTED WORK"
        title="Projects"
        description="Two distinct collections: client projects built with code, and UI/UX design work."
      />

      <section className="page-content-section" aria-label="Project collections">
        <div className="project-filters" role="group" aria-label="Choose a project type">
          {(Object.keys(categoryLabels) as ProjectCategory[]).map((category) => (
            <button
              className={`project-filter${activeCategory === category ? ' is-active' : ''}`}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              <span className="filter-index">{categoryLabels[category].number}</span>
              <span>{categoryLabels[category].label}</span>
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid" role="list">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.number} role="listitem">
                <div className="project-card-header">
                  <span className="project-card-index">{project.number}</span>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="project-tag-pill" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {project.image && (
                  <div
                    className="certificate-image-wrapper"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View full preview of ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="certificate-image-thumb"
                      loading="lazy"
                    />
                    <div className="certificate-image-overlay">
                      <span className="certificate-view-prompt">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                        Inspect preview
                      </span>
                    </div>
                  </div>
                )}

                <div className="project-card-body">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="body-copy">{project.description}</p>
                </div>

                <div className="project-card-footer">
                  <a
                    className="text-link"
                    href={project.href}
                    {...(project.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {project.linkText} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="project-empty-state" role="status">
            <span className="project-card-index">—</span>
            <div>
              <p className="content-eyebrow">COMING SOON</p>
              <h2>UI/UX design case studies are being curated.</h2>
            </div>
            <a className="text-link" href="#contact">
              Request design samples <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}

        <div className="projects-cta-banner">
          <div>
            <p className="content-eyebrow">HAVE A CUSTOM PROJECT?</p>
            <h3 className="projects-cta-heading">Need a bespoke web experience or custom design system?</h3>
          </div>
          <a className="project-cta" href="#contact">
            <span>Start a project</span>
            <span className="cta-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {selectedProject && selectedProject.image && createPortal(
        <div
          className="certificate-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="certificate-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="certificate-modal-header">
              <div>
                <p className="certificate-modal-issuer">PROJECT {selectedProject.number}</p>
                <h3 id="project-modal-title" className="certificate-modal-title">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="certificate-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
            <div className="certificate-modal-image-box">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="certificate-modal-image"
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </article>
  );
}
