/**
 * Central content configuration.
 * Replace the values here to re-brand the template — no component edits required.
 */

export interface CaseImage {
  src: string
  alt: string
  caption: string
}

export interface Project {
  slug: string
  title: string
  category: string
  year: string
  role: string
  summary: string
  cover: string
  coverAlt: string
  intro: string
  challenge: string
  approach: { heading: string; body: string }[]
  outcome: string
  images: CaseImage[]
  /** Optional live project URL — shown on the case page when present. */
  link?: string
}

export const site = {
  name: 'Ahmed Abdelmaqsoud',
  monogram: 'Ahmed Abdelmaqsoud',
  role: 'Full-stack developer (front-end focused) — React.js · Node.js',
  location: 'Egypt — working remotely',
  availability: 'Available for freelance projects',
  email: 'p638599@gmail.com',
  /** Add entries like { label: 'Instagram', href: 'https://…' }. Empty entries are hidden. */
  socials: [
    { label: 'GitHub', href: 'https://github.com/ahmedpaulo77' },
    { label: 'WhatsApp', href: 'https://wa.me/201220811060' },
  ] as { label: string; href: string }[],
  nav: [
    { label: 'Work', href: '/#work' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#capabilities' },
    { label: 'Contact', href: '/#contact' },
  ],
}

export const hero = {
  line1: 'Full-stack developer',
  line2: '(front-end focused) · React · Node.js',
}

export const studies = {
  heading: 'Recent builds',
  intro:
    'Live products and client sites across SaaS, clinics, commerce and construction — each one built, shipped and still running.',
}

export const about = {
  heading: 'About',
  paragraphs: [
    'I’m a full-stack developer with a front-end focus, based in Egypt — React.js and TypeScript on the front, Node.js REST APIs on the back. I build complete systems, not just pages: SaaS platforms, booking systems, and websites for clinics, businesses and online stores.',
    'Graduate of Future University in Egypt (FUE). I work as a freelancer on Khamsat, Mostaql and LinkedIn, and I’ve shipped 21 projects that are live and clickable.',
    'Every build starts with the flow: what the visitor needs to do, then the interface. I care about fast load times, clean responsive layouts, RTL Arabic support and handing over code the next developer can read.',
  ],
  experience: [
    { period: 'Now', item: 'Freelance full-stack developer — React.js, Node.js & Firebase' },
    { period: 'Platforms', item: 'Khamsat · Mostaql · LinkedIn' },
    { period: 'Shipped', item: '21 live projects — SaaS, booking, clinic & store websites' },
  ],
  portrait: '/images/about-dev.jpg',
  portraitAlt: 'MacBook Pro with code editor open showing JavaScript and GSAP animation code',
  portraitCaption: 'Working remotely from Egypt',
}

export const capabilities = {
  heading: 'Skills',
  meta: 'What I build with',
  items: [
    {
      title: 'Front-end development',
      body: 'Fast, accessible interfaces in React.js with modern JavaScript, HTML5 and CSS3 — responsive from phone to desktop.',
      tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'React Router'],
    },
    {
      title: 'E-commerce platforms',
      body: 'Bilingual storefronts with a real back office — variant catalogs, transactional checkout with atomic stock and coupon updates, shipping zones, contact-verified order tracking and live profit analytics. Built end to end for HeliData Tech.',
      tags: ['E-commerce', 'Checkout', 'Prisma transactions', 'Order tracking'],
    },
    {
      title: 'Node.js APIs',
      body: 'The REST APIs behind two of the platforms — JWT access and refresh tokens, role checks on every endpoint, and admin routes for the data the dashboards read.',
      tags: ['Node.js', 'REST API', 'JWT auth', 'Role-based access'],
    },
    {
      title: 'Firebase & data',
      body: 'Authentication, Firestore, storage and hosting — a secure data layer behind the interface, wired up and locked down at the rules level.',
      tags: ['Firebase Auth', 'Firestore', 'Storage', 'Hosting'],
    },
    {
      title: 'Motion & interaction',
      body: 'Scroll choreography, micro-interactions and WebGL post-processing with GSAP and custom GLSL — smooth on every device.',
      tags: ['GSAP', 'ScrollTrigger', 'WebGL', 'GLSL'],
    },
    {
      title: 'Ship & maintain',
      body: 'Vite builds, Git and GitHub workflows, and clean TypeScript so the codebase stays readable after launch.',
      tags: ['Vite', 'TypeScript', 'Git & GitHub'],
    },
  ],
}

export const contact = {
  heading: 'Let’s work together',
  line: 'Have a website, store, booking system or SaaS product in mind? I take on freelance projects and reply within a day.',
}

export const projects: Project[] = [
  {
    slug: 'helidata-tech',
    title: 'HeliData Tech',
    category: 'Bilingual e-commerce platform',
    year: '2026',
    role: 'Full-stack · React.js · TypeScript · Node.js · Express · Prisma · PostgreSQL · JWT',
    summary:
      'A complete bilingual (AR/EN) online store with a merchant operations dashboard — catalog, variants, cart, checkout, coupons, shipping, order tracking, analytics and role-based access on a real PostgreSQL back end.',
    cover: '/images/sites/helidata-tech-cover.webp',
    coverAlt: 'HeliData Tech storefront hero with bilingual navigation, yellow AeroPulse ANC headphones and a live price card',
    intro:
      'HeliData Tech is a full-stack e-commerce platform built end to end — a bilingual English/Arabic storefront and a merchant operations dashboard running on one Express + Prisma API with PostgreSQL. Shoppers browse 16 products and 47 variants, configure colour and capacity with live price and stock, check out with server-validated coupons and city-based shipping, then track their order with the email or phone used at checkout. Merchants manage products, orders, coupons, shipping zones and analytics from a role-protected dashboard — all in LTR English or mirrored RTL Arabic, light or dark.',
    challenge:
      'Demo storefronts usually stop at a product grid — stock never moves, coupons are not enforced and the admin panel is a mock. The goal was a production-shaped system where inventory and coupon limits stay correct under concurrent checkouts, customer data stays protected, and a visitor can explore every role in one click without compromising a real store.',
    approach: [
      {
        heading: 'Catalogue, variants and a transactional checkout',
        body: 'Every product carries variants with their own SKU, colour, capacity, price, compare-at price and live stock. Checkout creates the order inside a Prisma transaction that re-checks availability, atomically decrements stock and claims coupon usage with conditional updates, records status history and logs activity — so two shoppers cannot claim the same last unit or the last coupon use.',
      },
      {
        heading: 'Auth and data boundaries that hold',
        body: 'JWT access tokens pair with rotating httpOnly refresh tokens and reuse detection that revokes every session on a stolen token. RBAC separates customers from admins, Zod validates every payload, and rate limiters guard auth, checkout, tracking and coupon endpoints. Order tracking requires the matching email or phone, and wrong-contact and unknown-order lookups return the same generic 404.',
      },
      {
        heading: 'One dashboard, English or Arabic',
        body: 'The merchant dashboard covers live profit and category analytics, product and variant CRUD, an orders pipeline with status history, coupons with usage limits, shipping zones and CSV export. The whole interface is bilingual with mirrored RTL Arabic, light and dark themes, and a DEMO_MODE switch that keeps the one-click demo admin open while destructive deletes stay locked.',
      },
      {
        heading: 'Tested, shipped and observable',
        body: 'The API is covered by 25 automated tests (Vitest + Supertest) on a throwaway database and validated in GitHub Actions CI. Production runs on Render from a Blueprint with a health check and automatic Prisma schema sync plus seed on every deploy, with PostgreSQL hosted on Neon.',
      },
    ],
    outcome:
      'A live, deployed full-stack store with storefront, accounts, checkout, contact-verified tracking and a merchant dashboard backed by PostgreSQL on Neon — 25 passing API tests, green CI and automatic deploys.',
    images: [
      {
        src: '/images/sites/helidata-tech-detail.webp',
        alt: 'HeliData Tech catalog page with category filters, price range, live search and product cards',
        caption: 'Catalog — URL-driven filters, live search, sort modes and stock-aware variant cards.',
      },
      {
        src: '/images/sites/helidata-tech-detail2.webp',
        alt: 'HeliData Tech merchant dashboard with profit statistics, revenue by collection donut chart and KPI cards',
        caption: 'Merchant dashboard — profit, category mix, monthly comparison and live ops metrics.',
      },
      {
        src: '/images/sites/helidata-tech-detail3.webp',
        alt: 'HeliData Tech admin dashboard in Arabic with right-to-left layout',
        caption: 'Full RTL Arabic — the same dashboard mirrored and translated end to end.',
      },
      {
        src: '/images/sites/helidata-tech-detail4.webp',
        alt: 'HeliData Tech orders table with status tabs, payment methods and order status badges',
        caption: 'Orders — status pipeline and filtering, reflected instantly in customer tracking.',
      },
    ],
    link: 'https://helidata-tech.onrender.com',
  },
  {
    slug: 'aqarak',
    title: 'Aqarak',
    category: 'Property & rental management SaaS',
    year: '2026',
    role: 'Full-stack · React.js · TypeScript · Node.js · Prisma · PostgreSQL · JWT',
    summary:
      'A full-stack Arabic property management platform — buildings, units, automated rent schedules, WhatsApp reminders, maintenance tracking and owner net-payout statements.',
    cover: '/images/sites/aqarak-cover.webp',
    coverAlt: 'Aqarak property management landing page in Arabic showing a sunset residential tower and live portfolio KPI card',
    intro:
      'Aqarak is a full-stack property and rental management SaaS built end to end with React, TypeScript, Node.js, Express, Prisma ORM and PostgreSQL. It connects three roles — Office Admin, Property Owner and Tenant — inside one RTL Arabic platform with both light and dark modes, replacing spreadsheets and WhatsApp threads with tracked contracts, rent schedules and net-payout statements.',
    challenge:
      'Landlords and brokerage offices lose track of late rent, expiring leases and owner maintenance deductions. The platform had to enforce strict data isolation between owners, automate monthly payment schedules the moment a contract is signed, and let anyone test all three roles in one click.',
    approach: [
      {
        heading: 'Automated contract-to-payment engine',
        body: 'Creating a lease runs inside a Prisma transaction: the server generates the full monthly installment schedule automatically and flips the unit status to rented so no month is ever missed.',
      },
      {
        heading: 'Three role-scoped portals (RBAC)',
        body: 'Admin manages the full portfolio, Owners see only their own buildings and net statements, and Tenants view their lease, submit transfer references and open maintenance requests — all enforced by JWT checks on the API.',
      },
      {
        heading: 'Collections, WhatsApp & printable PDFs',
        body: 'Late payments surface immediately with one-tap WhatsApp reminder links, payment review workflows for InstaPay transfers, printable PDF rent receipts, and owner statements calculated as collected minus commission minus maintenance.',
      },
    ],
    outcome:
      'A live, deployed full-stack platform (GitHub Pages + Render + Neon PostgreSQL) with 6 editorial public pages, split-screen login with one-click demo access for all 3 roles, and a real relational backend that auto-seeds demo data on startup.',
    images: [
      {
        src: '/images/sites/aqarak-detail.webp',
        alt: 'Aqarak managed properties showcase with category and city filters and architectural property cards',
        caption: 'Managed properties catalogue — filterable by city and building type with detail modals.',
      },
      {
        src: '/images/sites/aqarak-detail2.webp',
        alt: 'Aqarak split-screen login page with one-click demo cards for Admin, Owner and Tenant',
        caption: 'Split-screen login with one-click demo access for Admin, Owner and Tenant roles.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/Aqarak/',
  },
  {
    slug: 'lingua',
    title: 'Lingua',
    category: 'Members-only English learning platform',
    year: '2026',
    role: 'Full-stack · React.js · Node.js REST API · JWT auth · RTL Arabic',
    summary:
      'A private English-learning platform for one teacher’s students — five progressive levels, focused ten-minute video lessons, and access the teacher unlocks step by step.',
    cover: '/images/sites/lingua-cover.webp',
    coverAlt: 'Lingua members-only English platform landing page with the hero headline and a sample lesson card',
    intro:
      'Lingua is a private English-learning platform built for a single teacher and their students. Rather than a public course marketplace, it runs like a closed classroom: five graded levels from A1 to C1, lessons that stay around ten minutes each, and an account the teacher opens by hand — so every student only ever sees the level they are ready for. I built it end to end — the React front end and the Node.js REST API that serves it.',
    challenge:
      'Most learning platforms hand everyone the same library and hope they keep up. Here the opposite was needed: total control for the teacher, clarity for the student, and enough security that a paid account cannot simply be shared around.',
    approach: [
      {
        heading: 'Levels that unlock on purpose',
        body: 'The five levels are sequential and locked by default. The teacher opens the exact level and videos a student is ready for, so progress is guided step by step instead of being left to the catalogue.',
      },
      {
        heading: 'Ten-minute lessons, saved progress',
        body: 'Each level holds ten to fifteen focused videos around ten minutes long, ordered on purpose and without padding. Watch progress is kept inside every level, so a student always resumes where they stopped.',
      },
      {
        heading: 'Hand-made accounts, one device at a time',
        body: 'There is no public sign-up: the teacher creates each account and sends an ID with a temporary password that is changed on first login. A session is tied to one device and locks itself after a short idle period.',
      },
      {
        heading: 'The Node.js API behind it',
        body: 'The front end is only half of it — I built the REST API it runs on: Node.js with JWT access and refresh tokens, admin endpoints for levels, students and videos, and a heartbeat check that keeps each account on a single device.',
      },
    ],
    outcome:
      'A working members-only platform — landing page, login, five graded levels, a teacher-controlled unlock flow and the Node.js API behind all of it — that reads clearly on a phone and keeps accounts honest.',
    images: [
      {
        src: '/images/sites/lingua-detail.webp',
        alt: 'Lingua features section listing levels, short video lessons and teacher follow-up',
        caption: 'Why the platform — levels, short lessons and teacher follow-up on one page.',
      },
      {
        src: '/images/sites/lingua-detail2.webp',
        alt: 'Lingua learning-experience section with a student at a laptop and the five level cards from Beginner to Advanced',
        caption: 'The learning experience, then the five levels from Beginner to Advanced.',
      },
      {
        src: '/images/sites/lingua-detail3.webp',
        alt: 'Lingua FAQ accordion about accounts, devices and levels, above the start call to action',
        caption: 'FAQ and the start CTA — how accounts are made and levels are opened.',
      },
    ],
    link: 'https://english-course-882.pages.dev/',
  },
  {
    slug: 'aamalypro',
    title: 'Aamaly Pro',
    category: 'Business management SaaS',
    year: '2026',
    role: 'React.js · Firebase · Dashboard UI',
    summary:
      'An Arabic business operating system — point of sale, invoices, inventory, clients and team permissions in one dashboard.',
    cover: '/images/sites/aamalypro-cover.webp',
    coverAlt: 'Aamaly Pro landing page in Arabic with the headline “manage your business from one place”',
    intro:
      'Small businesses often run on a point-of-sale, a spreadsheet and a WhatsApp group. Aamaly Pro puts those three into a single Arabic dashboard with a real data model behind it.',
    challenge:
      'One product that a shop, restaurant, clinic or company can all use — with isolated data per business and permissions an owner can understand without training.',
    approach: [
      {
        heading: 'POS first',
        body: 'Barcode sales, cashier shifts and thermal receipt printing are the daily entry point, because that is where the business actually lives.',
      },
      {
        heading: 'Documents that leave the screen',
        body: 'Professional invoices exported to PDF in one click, with stock updated automatically on every sale or purchase.',
      },
      {
        heading: 'Teams and isolation',
        body: 'Role-based permissions with complete data separation between businesses — all in RTL Arabic, with a demo mode and a 14-day trial.',
      },
    ],
    outcome:
      'A complete SaaS product: landing page, signup and trial flow, demo mode, and a dashboard built around daily operations.',
    images: [
      {
        src: '/images/sites/aamalypro-detail.webp',
        alt: 'Aamaly Pro landing page features section',
        caption: 'POS, invoices, inventory and team permissions — one platform.',
      },
      {
        src: '/images/sites/aamalypro-detail2.webp',
        alt: 'A lower section of the Aamaly Pro landing page',
        caption: 'Built for shops, restaurants and clinics alike.',
      },
    ],
    link: 'https://aamalypro.com/',
  },
  {
    slug: 'hr-portal',
    title: 'HR Portal',
    category: 'HR management SaaS',
    year: '2026',
    role: 'Full-stack · React.js · Node.js REST API · RTL Arabic · Dashboard UI',
    summary:
      'A complete human-resources platform with a public landing page, an admin dashboard and an employee portal — requests, leaves, attendance, documents and multi-level approvals in one place.',
    cover: '/images/sites/hr-portal-cover.webp',
    coverAlt: 'HR Portal sign-in screen with the Arabic welcome headline and role shortcuts',
    intro:
      'HR Portal is a full human-resources system built for companies that run on requests: time off, attendance, expenses, documents and payroll-adjacent workflows. It ships with three surfaces — a marketing landing page, an admin control panel and a self-service employee portal — all in Arabic with RTL layout and a built-in dark/light theme. The dashboards sit on a Node.js REST API I built alongside them, with role-based access enforced at the endpoint.',
    challenge:
      'Replace paper forms and group-chat approvals with one system where employees submit, managers review, and admins see the full picture — without training the whole company.',
    approach: [
      {
        heading: 'Role-based dashboards',
        body: 'Three tailored views — Admin, Manager and Employee — each showing only the stats and actions that role needs: pending requests, team overview and personal submissions.',
      },
      {
        heading: 'Requests & multi-level approval',
        body: 'Leaves, expenses, attendance corrections and documents flow through a configurable approval chain, with status badges and one-tap accept/reject actions.',
      },
      {
        heading: 'RTL-first with dark mode',
        body: 'Every screen is Arabic-first with correct RTL alignment, plus a dark/light toggle so the dashboard is comfortable in any office.',
      },
      {
        heading: 'The Node.js API behind the dashboards',
        body: 'I built the REST API the portal runs on — Node.js endpoints for authentication, attendance, leave balances, documents and dependents, with each role checked on the server before data comes back.',
      },
    ],
    outcome:
      'A live HR platform — React dashboards on top of a Node.js REST API — that replaces spreadsheets and chats with tracked requests, clear approvals and real-time visibility for every role.',
    images: [
      {
        src: '/images/sites/hr-portal-detail.webp',
        alt: 'HR Portal admin dashboard in dark mode with statistics cards, quick actions and recent activity',
        caption: 'Admin dashboard — live stats, quick actions and the latest requests.',
      },
      {
        src: '/images/sites/hr-portal-detail2.webp',
        alt: 'HR Portal manager dashboard with pending approvals and team overview',
        caption: 'Manager view — pending approvals and a team-wide overview.',
      },
      {
        src: '/images/sites/hr-portal-detail3.webp',
        alt: 'HR Portal employee portal with personal requests, balances and quick actions',
        caption: 'Employee portal — personal requests, balances and quick actions.',
      },
      {
        src: '/images/sites/hr-portal-detail4.webp',
        alt: 'HR Portal public landing page in Arabic with the hero headline and feature grid',
        caption: 'Public landing page — Arabic RTL marketing site for the platform.',
      },
    ],
    link: 'https://hr-web-7ie.pages.dev',
  },
  {
    slug: 'elkwayra',
    title: 'Elkwayra',
    category: 'Football quiz platform',
    year: '2025',
    role: 'React.js · RTL Arabic · Game logic',
    summary:
      'An Arabic football quiz platform where one host runs the phone and two teams compete through seven different trivia games.',
    cover: '/images/sites/elkwayra-cover.webp',
    coverAlt: 'Elkwayra home page with seven football game cards on a dark purple background',
    intro:
      'Football banter usually lives in group chats and notebooks. Elkwayra turns it into a set of party games: the host reads from the phone, two teams guess, and the points keep the score honest.',
    challenge:
      'Seven different games with one consistent scoring system — in an Arabic RTL interface that has to stay readable while a room is shouting over it.',
    approach: [
      {
        heading: 'One game, one guide',
        body: 'Guess Who, The Path, Risk, 100 Points, Top 3, Lineups and Cards each have their own rules page — the idea, how to play, how points are counted and a worked example.',
      },
      {
        heading: 'Host-first screens',
        body: 'The host holds the phone, so timers, reveals and score controls are sized for one hand and a loud table, not for a desktop dashboard.',
      },
      {
        heading: 'RTL by default',
        body: 'Arabic typography and layout are the primary design, with light and dark themes and an English toggle for mixed groups.',
      },
    ],
    outcome:
      'Seven playable games, question packs that keep growing, and a full guide section — one Arabic platform for football nights.',
    images: [
      {
        src: '/images/sites/elkwayra-detail.webp',
        alt: 'Elkwayra game grid with Risk, The Path and Guess Who cards',
        caption: 'Seven game modes — each with its own rules and scoring.',
      },
      {
        src: '/images/sites/elkwayra-detail2.webp',
        alt: 'A lower section of the Elkwayra site',
        caption: 'Guides for every mode, written for the host.',
      },
    ],
    link: 'https://elkwayra.com/',
  },
  {
    slug: 'rwcon',
    title: 'RWCON',
    category: 'Contracting & landscaping',
    year: '2025',
    role: 'React.js · RTL Arabic · Project gallery',
    summary:
      'A contracting and landscaping company site — pools, fountains, landscape, plants and general contracting, with real project photography.',
    cover: '/images/sites/rwcon-cover.webp',
    coverAlt: 'RWCON home page with a landscaped garden hero and Arabic headline',
    intro:
      'RWCON sells physical work: swimming pools, water features and green spaces for hotels and compounds in Saudi Arabia. The site had to show the work, not describe it.',
    challenge:
      'Present six very different service lines without the page turning into a catalogue, and keep every project reachable on a phone.',
    approach: [
      {
        heading: 'Services as chapters',
        body: 'Pools, fountains, landscape, plants, Magic and general contracting each get their own section with named projects underneath.',
      },
      {
        heading: 'Proof over claims',
        body: 'Real references — Holiday Inn Tabuk, the NHC landscape — carry the credibility instead of slogans.',
      },
      {
        heading: 'WhatsApp as the funnel',
        body: 'Every service ends in a direct WhatsApp conversation, which is how the market actually buys.',
      },
    ],
    outcome:
      'A bilingual-ready company site that walks a visitor from a finished project photo to a WhatsApp message in two taps.',
    images: [
      {
        src: '/images/sites/rwcon-detail.webp',
        alt: 'RWCON services section with pool, fountain and landscape cards',
        caption: 'Six service lines, each anchored by a real project.',
      },
      {
        src: '/images/sites/rwcon-detail2.webp',
        alt: 'A lower section of the RWCON site',
        caption: 'From design to handover — the process on one page.',
      },
    ],
    link: 'https://rwcon-sa.com/',
  },
  {
    slug: 'dar-furniture',
    title: 'Dar',
    category: 'Furniture storefront & configurator',
    year: '2026',
    role: 'React 18 · TypeScript · Vite · RTL Arabic · Pricing engine',
    summary:
      'A furniture workshop site where the price is part of the product: pick a model, a size and a fabric and the total plus the instalment plan recalculate instantly — then the whole order leaves in a single WhatsApp message.',
    cover: '/images/sites/dar-cover.jpg',
    coverAlt:
      'Dar furniture homepage in Arabic with a sand linen three-seat sofa and the headline “furniture made to your size, not the warehouse’s”',
    intro:
      'Dar is a self-initiated concept for a furniture workshop that sells made-to-measure pieces. Most furniture sites show a photo and a phone number; this one lets the visitor build the piece — model, width in centimetres, fabric and leg finish — and watch the price, the deposit and the monthly instalment move with every choice. Six pieces across sofas, armchairs and tables, Arabic-first with a full RTL layout, and no back end: the whole catalogue lives in one typed file and the build ships as static files.',
    challenge:
      'Furniture pricing is where customers drop off: the size changes the price, the fabric changes it again, and the answer is usually “call us”. The brief was to make that calculation visible, keep it honest, and turn the finished configuration into a message the workshop can quote from — without a dashboard, a database or a single API call.',
    approach: [
      {
        heading: 'A price engine, not a price tag',
        body: 'Every piece has a base cost, a price per linear metre and a fabric multiplier, so 180 cm in linen and 260 cm in velvet are two different products at two different prices. The quote breaks itself down line by line, then adds a deposit-and-instalments plan, so the buyer sees the maths instead of trusting a number.',
      },
      {
        heading: 'Photo and technical drawing side by side',
        body: 'The studio photograph carries the realism, and a switch flips to a parametric SVG of the same piece that actually resizes with the chosen width and recolours with the chosen fabric — dimensions in centimetres drawn on the frame. Realism for desire, a schematic for decisions.',
      },
      {
        heading: 'Static by design, deployable in one push',
        body: 'No server, no database, no CMS to maintain: the catalogue is typed data, the artwork is geometry, and the build is a folder of static files. It runs on GitHub Pages behind a hash router, so the whole site is one repository and one Actions workflow.',
      },
    ],
    outcome:
      'A six-page Arabic storefront — home, filterable collection, product configurator, materials, workshop story and contact — where any piece can be specified, priced and sent to WhatsApp in under a minute, with a build small enough to host for free.',
    images: [
      {
        src: '/images/sites/dar-detail.jpg',
        alt: 'Dar collection page with filterable cards for sofas, armchairs and tables',
        caption: 'The collection — six pieces, filtered by family, each card opening on its own configurator.',
      },
      {
        src: '/images/sites/dar-detail2.jpg',
        alt: 'Dar product page for the three-seat sofa with size options, fabric swatches and leg finishes',
        caption: 'Product page — size, fabric and legs, with the live quote following every choice.',
      },
      {
        src: '/images/sites/dar-detail3.jpg',
        alt: 'Dar materials page listing six upholstery fabrics and three table finishes',
        caption: 'Materials — the fabric library that feeds both the story and the price multiplier.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/Furniture/',
  },
  {
    slug: 'dhaman',
    title: 'Dhaman',
    category: 'Maintenance services site',
    year: '2025',
    role: 'React.js · Responsive · Local SEO',
    summary:
      'A maintenance and finishing company in Banha — appliance repair and apartment finishing, with clear services, reviews and one-tap contact.',
    cover: '/images/sites/dhaman-cover.webp',
    coverAlt: 'Dhaman maintenance company home page in Arabic',
    intro:
      'A local maintenance office competing on trust: does the technician arrive, is the work guaranteed, is the price clear before starting.',
    challenge:
      'Answer the three questions local customers actually ask — what, how fast, how much — before they scroll past.',
    approach: [
      {
        heading: 'Services split in two',
        body: 'Appliance maintenance and apartment finishing are separated up front, each with its own list of work and guarantees.',
      },
      {
        heading: 'Local trust signals',
        body: 'Customer reviews, a quality guarantee and straightforward pricing language, written for a Banha audience.',
      },
      {
        heading: 'One tap to contact',
        body: 'Phone and WhatsApp actions repeat after every section instead of hiding in a footer.',
      },
    ],
    outcome:
      'A compact services site that reads like a shopfront: who they are, what they fix, and how to call them.',
    images: [
      {
        src: '/images/sites/dhaman-detail.webp',
        alt: 'Dhaman services section with maintenance and finishing cards',
        caption: 'Two service tracks with clear scopes.',
      },
      {
        src: '/images/sites/dhaman-detail2.webp',
        alt: 'A lower section of the Dhaman site',
        caption: 'Reviews and guarantees placed where decisions happen.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/etqan/#/',
  },
  {
    slug: 'elite',
    title: 'Élite Store',
    category: 'Fashion e-commerce',
    year: '2025',
    role: 'React.js · Cart UI · Product grid',
    summary:
      'A multi-category fashion store — men, women and kids — with featured collections, a working cart and a timed winter offer.',
    cover: '/images/sites/elite-cover.webp',
    coverAlt: 'Élite fashion store hero with a model and the headline “Style that speaks for you”',
    intro:
      'A storefront has to do three jobs quickly: show the collection, price it clearly, and get out of the way of the buy button.',
    challenge:
      'Three audiences — men, women, kids — in one storefront, without the landing page becoming a directory.',
    approach: [
      {
        heading: 'Category-first browsing',
        body: 'The hero leads into three clearly separated collections, each with its own product cards and sale states.',
      },
      {
        heading: 'Storefront mechanics',
        body: 'Cart drawer, discount badges and a countdown offer block give the page the rhythm of a real shop.',
      },
      {
        heading: 'Cards that sell',
        body: 'Product cards lead with image, price and quick add — one decision per card.',
      },
    ],
    outcome:
      'A complete front-end storefront, ready to be connected to a real catalogue and payment flow.',
    images: [
      {
        src: '/images/sites/elite-detail.webp',
        alt: 'Élite featured collections section',
        caption: 'Three collections, one storefront rhythm.',
      },
      {
        src: '/images/sites/elite-detail2.webp',
        alt: 'A lower section of the Élite store',
        caption: 'Sale states and a timed offer, handled in the UI.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/elite/',
  },
  {
    slug: 'elegance',
    title: 'Élégance',
    category: 'Women’s fashion store',
    year: '2025',
    role: 'React.js · Editorial commerce',
    summary:
      'A women’s fashion boutique built like an editorial — collections, lookbook sections and a working cart.',
    cover: '/images/sites/elegance-cover.webp',
    coverAlt: 'Élégance women’s fashion hero with the headline “Dress with intention”',
    intro:
      'A boutique lives on taste, not on grid density. Élégance needed a storefront that reads like a magazine and still sells.',
    challenge:
      'Keep the editorial calm of a lookbook while giving shoppers categories, prices and a cart they can trust.',
    approach: [
      {
        heading: 'Collections as chapters',
        body: 'Dresses, tops, skirts and outerwear are presented as curated sets with counts and editor picks.',
      },
      {
        heading: 'Editorial spacing',
        body: 'Generous typography and whitespace, with sale states kept quiet instead of shouting from every card.',
      },
      {
        heading: 'Cart that stays out of the way',
        body: 'A lightweight cart drawer with quantities and totals, so the browsing never breaks.',
      },
    ],
    outcome:
      'A boutique storefront with a reading order — the collection reads first, the cart follows.',
    images: [
      {
        src: '/images/sites/elegance-detail.webp',
        alt: 'Élégance shop-by-collection section',
        caption: 'Four collections with editor picks.',
      },
      {
        src: '/images/sites/elegance-detail2.webp',
        alt: 'A lower section of the Élégance store',
        caption: 'Quiet sale states inside an editorial layout.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/Elegance/',
  },
  {
    slug: 'dr-mohamed',
    title: 'Dr. Mohamed Omar',
    category: 'Ophthalmology clinic',
    year: '2025',
    role: 'React.js · RTL Arabic · Appointment CTAs',
    summary:
      'A consultant ophthalmologist’s site — credentials, services from cataract to LASIK, and appointment booking at every step.',
    cover: '/images/sites/dr-mohamed-cover.webp',
    coverAlt: 'Dr. Mohamed Omar ophthalmology site hero in Arabic',
    intro:
      'A medical site is a trust document. Patients check the credentials, the procedures offered and how to book — usually in that order.',
    challenge:
      'Make twenty years of experience and a Cambridge fellowship legible in a few seconds, without a wall of text.',
    approach: [
      {
        heading: 'Credentials first',
        body: 'Fellowship, years of practice and procedure counts sit directly under the name, before any sales language.',
      },
      {
        heading: 'Procedures in plain Arabic',
        body: 'Cataract, lens implants, LASIK and retinal care each get a short, readable service block.',
      },
      {
        heading: 'Booking everywhere',
        body: 'The appointment action repeats in the header, the hero and every section end.',
      },
    ],
    outcome:
      'A calm clinic site that answers “who is this doctor and how do I get an appointment” on one screen.',
    images: [
      {
        src: '/images/sites/dr-mohamed-detail.webp',
        alt: 'Dr. Mohamed Omar services section',
        caption: 'Procedures explained in plain Arabic.',
      },
      {
        src: '/images/sites/dr-mohamed-detail2.webp',
        alt: 'A lower section of the ophthalmology site',
        caption: 'Booking repeated wherever a decision happens.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/dr-mohamed/',
  },
  {
    slug: 'dr-allam-clinic',
    title: 'Dr. Mahmoud Allam',
    category: 'Clinical nutrition clinic',
    year: '2025',
    role: 'React.js · RTL Arabic · BMI calculator',
    summary:
      'A clinical nutrition site — custom plans, therapeutic diets and online follow-up, with a built-in BMI calculator.',
    cover: '/images/sites/dr-allam-clinic-cover.webp',
    coverAlt: 'Dr. Mahmoud Allam nutrition clinic hero in Arabic',
    intro:
      'Nutrition clients decide with numbers and proof. The site had to show results, explain the programmes and give a first step that takes thirty seconds.',
    challenge:
      'Present before-and-after results honestly, and turn an interested visitor into a booked consultation without a phone call.',
    approach: [
      {
        heading: 'Results up front',
        body: 'Latest results and patient ratings sit near the top, next to the programmes that produced them.',
      },
      {
        heading: 'Programmes with boundaries',
        body: 'Custom plans, therapeutic nutrition and online follow-up are separated so each visitor recognises their case.',
      },
      {
        heading: 'A thirty-second first step',
        body: 'A BMI calculator gives an immediate answer, then hands over to the booking action.',
      },
    ],
    outcome:
      'A clinic site that turns curiosity into a BMI check, and a BMI check into a consultation request.',
    images: [
      {
        src: '/images/sites/dr-allam-clinic-detail.webp',
        alt: 'Dr. Mahmoud Allam services section',
        caption: 'Programmes split by case, not by marketing.',
      },
      {
        src: '/images/sites/dr-allam-clinic-detail2.webp',
        alt: 'A lower section of the nutrition clinic site',
        caption: 'The BMI calculator as the first step.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/dr-allam-clinic/',
  },
  {
    slug: 'hayah-clinic',
    title: 'Hayah Clinic',
    category: 'Weight-loss & physio clinic',
    year: '2025',
    role: 'React.js · RTL Arabic · Multi-branch',
    summary:
      'A weight-loss and physiotherapy clinic with three branches, before-and-after galleries and online Zoom consultations.',
    cover: '/images/sites/hayah-clinic-cover.webp',
    coverAlt: 'Hayah Clinic hero in Arabic with clinic branding',
    intro:
      'Three branches, one brand. The site had to make the clinic feel close — whichever branch a patient is near — and make booking trivial.',
    challenge:
      'Carry a large service menu (weight loss, physiotherapy, LPG, rehabilitation) without losing one clear path to booking.',
    approach: [
      {
        heading: 'Branches as a first-class choice',
        body: 'Banha, New Cairo and Sheikh Zayed are visible early, with their own contact paths.',
      },
      {
        heading: 'Proof in the gallery',
        body: 'Before-and-after results and patient testimonials are structured, not scattered.',
      },
      {
        heading: 'Two ways to book',
        body: 'In-clinic booking and Zoom consultation both live in the header, plus a BMI calculator for first-timers.',
      },
    ],
    outcome:
      'A multi-branch clinic site that reads as one brand and books as three local practices.',
    images: [
      {
        src: '/images/sites/hayah-clinic-detail.webp',
        alt: 'Hayah Clinic services section',
        caption: 'A large menu kept navigable.',
      },
      {
        src: '/images/sites/hayah-clinic-detail2.webp',
        alt: 'A lower section of the Hayah Clinic site',
        caption: 'Branches, results and reviews in one flow.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/ahmed-abdelkader/#/',
  },
  {
    slug: 'shiny-dental',
    title: 'Shiny Dental',
    category: 'Dental clinic',
    year: '2025',
    role: 'React.js · Bilingual UI · Service gallery',
    summary:
      'A dental clinic in Banha — cosmetic and implant dentistry, a service gallery and a bilingual Arabic/English interface.',
    cover: '/images/sites/shiny-dental-cover.webp',
    coverAlt: 'Shiny Dental clinic hero in Arabic',
    intro:
      'Dental patients choose on aesthetics as much as on credentials. Shiny Dental needed a site that looks like the clinic: bright, precise, reassuring.',
    challenge:
      'Present fifteen procedures without a wall of text, and serve Arabic and English visitors from one codebase.',
    approach: [
      {
        heading: 'Procedures as cards',
        body: 'Whitening, implants, orthodontics, veneers, root canals and paediatric care each get a short card with a clear next step.',
      },
      {
        heading: 'Bilingual by design',
        body: 'An Arabic/English switch with mirrored layout, so neither language is an afterthought.',
      },
      {
        heading: 'Trust built in',
        body: 'Patient counts, years of practice and a free-consultation action sit above the fold.',
      },
    ],
    outcome:
      'A clinic site that presents a full service menu in two languages, with booking always one tap away.',
    images: [
      {
        src: '/images/sites/shiny-dental-detail.webp',
        alt: 'Shiny Dental services grid',
        caption: 'Fifteen procedures as scannable cards.',
      },
      {
        src: '/images/sites/shiny-dental-detail2.webp',
        alt: 'A lower section of the Shiny Dental site',
        caption: 'Gallery, reviews and FAQ in one flow.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/shiny-dental/#/',
  },
  {
    slug: 'global-auto-parts',
    title: 'Global Auto Parts',
    category: 'Auto-parts B2B catalogue',
    year: '2025',
    role: 'React.js · Search & filters · B2B flow',
    summary:
      'An import/export auto-parts business — brand search, OEM part cards, shipment tracking and container quote requests.',
    cover: '/images/sites/global-auto-parts-cover.webp',
    coverAlt: 'Global Auto Parts hero in Arabic with vehicle brand search',
    intro:
      'Wholesale buyers arrive with a part number, not a mood. This site is built around the search box and the quote request.',
    challenge:
      'Make thousands of parts feel searchable, and separate the two audiences — workshops buying small quantities and importers asking for containers.',
    approach: [
      {
        heading: 'Search before story',
        body: 'Brand selection and part search sit in the hero, above any brand messaging.',
      },
      {
        heading: 'Parts with real data',
        body: 'Cards carry OEM numbers, origin country and stock state — the fields a buyer checks.',
      },
      {
        heading: 'Two clear funnels',
        body: 'Shipment tracking for existing orders, and a container/B2B quote form for new ones.',
      },
    ],
    outcome:
      'A B2B catalogue front end that behaves like a trade counter: search, verify, request a quote.',
    images: [
      {
        src: '/images/sites/global-auto-parts-detail.webp',
        alt: 'Global Auto Parts product cards',
        caption: 'OEM numbers and stock state on every card.',
      },
      {
        src: '/images/sites/global-auto-parts-detail2.webp',
        alt: 'A lower section of the auto-parts site',
        caption: 'Quote requests and shipment tracking side by side.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/cars/',
  },
  {
    slug: 'bloom-kitchen',
    title: 'Bloom Kitchen',
    category: 'Restaurant website',
    year: '2025',
    role: 'React.js · Menu & gallery',
    summary:
      'A restaurant site with a structured menu, a food gallery, table reservations and a direct order action.',
    cover: '/images/sites/bloom-kitchen-cover.webp',
    coverAlt: 'Bloom Kitchen hero with a plated dish and Arabic headline',
    intro:
      'Restaurant visitors decide in seconds: does the food look good, is it nearby, and can I order or book right now.',
    challenge:
      'A menu of dozens of dishes that stays readable on a phone, with ordering one thumb away.',
    approach: [
      {
        heading: 'Menu as the centre',
        body: 'Dishes grouped by meal and category, with prices, descriptions and best-sellers first.',
      },
      {
        heading: 'Appetite first',
        body: 'Photography leads every section — the gallery is part of the menu, not a separate page.',
      },
      {
        heading: 'Two conversion paths',
        body: 'Order now for delivery, or reserve a table — both in the header and repeated after the menu.',
      },
    ],
    outcome:
      'A restaurant front end that works as a menu, a gallery and an ordering entry point at once.',
    images: [
      {
        src: '/images/sites/bloom-kitchen-detail.webp',
        alt: 'Bloom Kitchen menu cards',
        caption: 'Menu cards with prices and short descriptions.',
      },
      {
        src: '/images/sites/bloom-kitchen-detail2.webp',
        alt: 'A lower section of the Bloom Kitchen site',
        caption: 'Gallery and ordering actions together.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/food/',
  },
  {
    slug: 'bookflow',
    title: 'BookFlow',
    category: 'Booking SaaS',
    year: '2026',
    role: 'React.js · Firebase · Booking logic',
    summary:
      'An Arabic booking system for clinics, salons and training centres — multi-branch, conflict-free slots and instant email notifications.',
    cover: '/images/sites/bookflow-cover.webp',
    coverAlt: 'BookFlow landing page in Arabic with the product name',
    intro:
      'Booking software fails in one place: two people book the same slot. BookFlow was built around preventing that, and around a price a local business can say yes to.',
    challenge:
      'Explain a booking product in one page, and make the trial and demo obvious enough that a salon owner signs up without a sales call.',
    approach: [
      {
        heading: 'No double bookings',
        body: 'Slots are computed per branch and service, so an overlapping appointment is technically impossible.',
      },
      {
        heading: 'Branches, hours, services',
        body: 'Each branch carries its own working hours, appointment length, days off and price list.',
      },
      {
        heading: 'A dashboard, not a spreadsheet',
        body: 'One admin screen to view, cancel and follow bookings, with an email notification on every reservation.',
      },
    ],
    outcome:
      'A product page plus a working booking flow — signup, branches, services and a shareable booking link.',
    images: [
      {
        src: '/images/sites/bookflow-detail.webp',
        alt: 'BookFlow features section',
        caption: 'Conflict-free slots, branches and notifications.',
      },
      {
        src: '/images/sites/bookflow-detail2.webp',
        alt: 'A lower section of the BookFlow landing page',
        caption: 'Three steps from signup to a shared booking link.',
      },
    ],
    link: 'https://bookflow-amber.vercel.app/',
  },
  {
    slug: 'al-nokhba-law',
    title: 'Al-Nokhba',
    category: 'Law firm website',
    year: '2025',
    role: 'React.js · Scroll motion · Arabic typography',
    summary:
      'A corporate law firm site — practice areas, team, articles and consultation booking, with a slow, deliberate motion language.',
    cover: '/images/sites/al-nokhba-law-cover.webp',
    coverAlt: 'Al-Nokhba law firm hero in Arabic with the headline “your right deserves unwavering defence”',
    intro:
      'A law firm sells judgement, not speed. The site had to feel composed — large type, long lines, and motion that never hurries.',
    challenge:
      'Make a twenty-year practice feel current, and turn three practice areas into a clear navigation instead of a list.',
    approach: [
      {
        heading: 'Three practice paths',
        body: 'Commercial law, litigation and arbitration, and corporate law are separated with their own scopes and language.',
      },
      {
        heading: 'Motion as tone',
        body: 'Scroll-driven reveals and a draggable 3D emblem give the page a slow, weighty rhythm.',
      },
      {
        heading: 'Consultation as the goal',
        body: 'Every section resolves into the same action: book a consultation.',
      },
    ],
    outcome:
      'A firm site with an editorial voice — practice areas, team and articles under one restrained design system.',
    images: [
      {
        src: '/images/sites/al-nokhba-law-detail.webp',
        alt: 'Al-Nokhba practice areas section',
        caption: 'Practice areas as three clear paths.',
      },
      {
        src: '/images/sites/al-nokhba-law-detail2.webp',
        alt: 'A lower section of the law firm site',
        caption: 'Team and articles in the same measured grid.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/law/',
  },
  {
    slug: 'savor',
    title: 'SAVOR',
    category: 'Restaurant website',
    year: '2025',
    role: 'React.js · TypeScript · Interactive menu',
    summary:
      'A restaurant website with an interactive menu sorted by category and price, table reservation system, and an about section.',
    cover: '/images/sites/savor-cover.jpg',
    coverAlt: 'SAVOR restaurant interior with dark wood and warm lighting',
    intro:
      'SAVOR needed a site that works as both a menu and a reservation tool — without one getting in the way of the other.',
    challenge:
      'Present a full menu with categories and prices in a way that feels easy to browse on a phone, while keeping table booking always one tap away.',
    approach: [
      {
        heading: 'Interactive menu',
        body: 'Dishes are grouped by category with prices clearly shown — visitors can filter by section without leaving the page.',
      },
      {
        heading: 'Table reservation',
        body: 'A simple booking form lets guests pick a date, time and party size directly from the site.',
      },
      {
        heading: 'About the restaurant',
        body: 'A dedicated section tells the story of the place — atmosphere, philosophy and what makes it worth the visit.',
      },
    ],
    outcome:
      'A clean restaurant front end that handles menu browsing, reservations and brand storytelling in one flow.',
    images: [
      {
        src: '/images/sites/savor-detail.jpg',
        alt: 'SAVOR signature ribs dish on a wooden board',
        caption: 'Menu items presented with photography and clear pricing.',
      },
      {
        src: '/images/sites/savor-detail2.jpg',
        alt: 'SAVOR salmon dish with vegetables',
        caption: 'Category filters keep the menu scannable.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/restaurant/#/',
  },
  {
    slug: 'forme',
    title: 'FORME',
    category: 'Fashion concept store',
    year: '2026',
    role: 'React.js · Editorial commerce',
    summary:
      'A concept clothing label — a quiet editorial storefront with a numbered collection, product rotation and a cart.',
    cover: '/images/sites/forme-cover.webp',
    coverAlt: 'FORME concept store hero with the headline “Less noise. More you.”',
    intro:
      'FORME sells a point of view more than a catalogue. The storefront had to stay quiet enough for that idea to land.',
    challenge:
      'Build a store that feels like a lookbook but behaves like a shop — sizes, prices, cart — with no clutter.',
    approach: [
      {
        heading: 'Numbered collection',
        body: 'The collection is presented as an editorial spread, with each piece introduced rather than listed.',
      },
      {
        heading: 'Rotation, not grid',
        body: 'Products appear in a rotating sequence, so the page reads like a story rather than a shelf.',
      },
      {
        heading: 'Quiet commerce',
        body: 'Prices, bag and add-to-cart stay minimal and legible, never competing with the photography.',
      },
    ],
    outcome:
      'A concept storefront that carries the label’s tone and still completes the sale.',
    images: [
      {
        src: '/images/sites/forme-detail.webp',
        alt: 'FORME collection section',
        caption: 'The everyday collection, numbered.',
      },
      {
        src: '/images/sites/forme-detail2.webp',
        alt: 'A lower section of the FORME store',
        caption: 'The rotation — products as a sequence.',
      },
    ],
    link: 'https://ahmedpaulo77.github.io/clothes/',
  },
]

/** Motion parameters — tweak timing/easing globally here. */
export const motion = {
  ease: 'power3.out',
  heroReveal: { duration: 1.1, stagger: 0.12 },
  transition: { duration: 0.55 },
}

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

