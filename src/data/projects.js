// Project data. Descriptions are DRAFTS written from the brief — edit freely.
// Set roleConfirm to false once you have checked the role for that project.
import two99Cover from '../assets/two99/01-cover.webp'
import two99Sketch from '../assets/two99/02-logo-sketch.webp'
import two99LogoSystem from '../assets/two99/03-logo-system.webp'
import two99Palette from '../assets/two99/04-colour-palette.webp'
import two99Typography from '../assets/two99/05-typography.webp'
import two99Cards from '../assets/two99/06-business-cards.webp'
import two99Stationery from '../assets/two99/07-stationery.webp'
import two99Bottles from '../assets/two99/08-bottles.webp'
import two99Website from '../assets/two99/09-website.webp'
import two99AppIcon from '../assets/two99/10-app-icon.webp'
import two99Billboard from '../assets/two99/11-billboard.webp'
import two99Metro from '../assets/two99/12-metro-ads.webp'
import gaming01 from '../assets/gaming/gaming-01.webp'
import gaming02 from '../assets/gaming/gaming-02.webp'
import gaming03 from '../assets/gaming/gaming-03.webp'
import gaming04 from '../assets/gaming/gaming-04.webp'
import gaming05 from '../assets/gaming/gaming-05.webp'
import gaming06 from '../assets/gaming/gaming-06.webp'
import coffee01 from '../assets/coffee/coffee-01.webp'
import coffee02 from '../assets/coffee/coffee-02.webp'
import coffee03 from '../assets/coffee/coffee-03.webp'
import coffee04 from '../assets/coffee/coffee-04.webp'
import coffee05 from '../assets/coffee/coffee-05.webp'
import coffee06 from '../assets/coffee/coffee-06.webp'

export const projects = [
  {
    id: 'bgv-billing-validation',
    num: '01',
    title: 'BGV Billing Validation Automation',
    category: 'automation',
    catLabel: 'Automation',
    tone: 'cobalt',
    tools: ['IBM RPA', 'Python', 'OCR', 'PDF extraction'],
    role: 'RPA Developer — Catnip Infotech Pvt. Ltd.',
    roleConfirm: true,
    summary:
      'An automation flow for background verification (BGV) billing. It reads billing documents, pulls the key values with OCR and PDF extraction, and checks each entry against the set rules. The flow replaces slow manual checking with a repeatable automated check.',
    visual: 'console',
    mark: 'BGV',
  },
  {
    id: 'sap-hiring-rehire',
    num: '02',
    title: 'SAP Manual Hiring and Rehire Automation',
    category: 'automation',
    catLabel: 'Automation',
    tone: 'cobalt',
    tools: ['IBM RPA', 'Python'],
    role: 'RPA Developer — Catnip Infotech Pvt. Ltd.',
    roleConfirm: true,
    summary:
      'An automation flow for the manual hiring and rehire steps in SAP. It runs the same screen steps in the same order every time, so the team does not need to repeat them by hand for each case.',
    visual: 'flow',
    mark: 'SAP',
  },
  {
    id: 'salary-updation',
    num: '03',
    title: 'Salary Updation Automation',
    category: 'automation',
    catLabel: 'Automation',
    tone: 'cobalt',
    tools: ['IBM RPA', 'Python'],
    role: 'RPA Developer — Catnip Infotech Pvt. Ltd.',
    roleConfirm: true,
    summary:
      'An automation flow that applies salary updates from a prepared input source. It enters each change step by step, which keeps updates consistent and cuts repeated manual entry.',
    visual: 'flow',
    mark: 'PAY',
  },
  {
    id: 'bgv-analytics-dashboard',
    num: '04',
    title: 'BGV Billing & Discrepancy Analytics Dashboard',
    category: 'analytics',
    catLabel: 'Analytics',
    tone: 'lilac',
    tools: ['Python', 'SQL', 'PostgreSQL', 'Power BI', 'Excel'],
    role: 'Analytics project — role title to confirm',
    roleConfirm: true,
    summary:
      'A dashboard that brings BGV billing records into one view and highlights discrepancies. SQL queries prepare the data, Python and Pandas clean it, and Power BI shows billing totals, mismatch patterns and the records that need a closer look.',
    visual: 'console-compact',
    mark: 'DASH',
  },
  {
    id: 'two99-rebranding',
    num: '05',
    title: 'TWO99 Brand Redesign',
    category: 'design',
    catLabel: 'Design',
    tone: 'orange',
    featured: true,
    link: 'https://www.behance.net/gallery/260359135/TWO99-Brand-Redesign',
    linkLabel: 'View the full project on Behance',
    galleryAllLabel: 'See all 29 images on Behance',
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop'],
    role: 'Design project — role title to confirm',
    roleConfirm: true,
    summary:
      'A rebranding project for Two99. It covers the visual identity direction: logo use, colour, typography and the brand assets that keep the look consistent across touchpoints. The full case study is on Behance.',
    visual: 'gallery',
    gallery: [
      {
        src: two99Cover,
        caption: 'Brand cover',
        alt: 'TWO99 visual identity cover with the logo and a hand pointing at it.',
      },
      {
        src: two99Sketch,
        caption: 'Logo sketch',
        alt: 'Pencil sketch of the two99 logo on grid paper.',
      },
      {
        src: two99LogoSystem,
        caption: 'Logo system',
        alt: 'two99 logo system on black with white and cyan tiles.',
      },
      {
        src: two99Palette,
        caption: 'Colour palette',
        alt: 'TWO99 colour palette with blue, cyan and dark tones.',
      },
      {
        src: two99Typography,
        caption: 'Typography',
        alt: 'TWO99 typography with Montserrat and Ascent Pro.',
      },
      {
        src: two99Cards,
        caption: 'Business cards',
        alt: 'Black TWO99 business cards with the cyan logo.',
      },
      {
        src: two99Stationery,
        caption: 'Stationery',
        alt: 'TWO99 stationery set with folder, cards and pen.',
      },
      {
        src: two99Bottles,
        caption: 'Merchandise',
        alt: 'TWO99 branded bottles in white, black and blue.',
      },
      {
        src: two99Website,
        caption: 'Website',
        alt: 'TWO99 website shown on a laptop screen.',
      },
      {
        src: two99AppIcon,
        caption: 'App icon',
        alt: 'TWO99 app icon on a phone screen.',
      },
      {
        src: two99Billboard,
        caption: 'Bus stop billboard',
        alt: 'TWO99 bus stop billboard with the line The Future of Digital Growth.',
      },
      {
        src: two99Metro,
        caption: 'Metro station ads',
        alt: 'TWO99 posters at a metro station.',
      },
    ],
    mark: '299',
  },
  {
    id: 'juice-brand-website',
    num: '06',
    title: 'Juice Brand Website UI/UX Design',
    category: 'design',
    catLabel: 'Design',
    tone: 'orange',
    tools: ['Figma', 'UI/UX'],
    role: 'UI/UX Designer Intern — Vinsup Infotech Pvt. Ltd. (to confirm)',
    roleConfirm: true,
    summary:
      'UI/UX design for a juice brand website. It covers page layout, visual style, section ideas and the main screens a visitor moves through, designed in Figma.',
    visual: 'poster',
    mark: 'JCE',
  },
  {
    id: 'surabhi-makeover',
    num: '07',
    title: 'Surabhi Makeover Branding Project',
    category: 'design',
    catLabel: 'Design',
    tone: 'orange',
    tools: ['Adobe Illustrator', 'Photoshop', 'Canva'],
    role: 'Freelance Graphic Designer — Surabhi Makeover',
    roleConfirm: false,
    summary:
      'Branding work for Surabhi Makeover. It covers the brand look and the design assets used for promotion, made with Adobe Illustrator, Photoshop and Canva.',
    visual: 'poster',
    mark: 'SM',
  },
  {
    id: 'gaming-app-case-study',
    num: '08',
    title: 'Gaming App Case Study',
    category: 'design',
    catLabel: 'Design',
    tone: 'cobalt',
    featured: true,
    link: 'https://www.behance.net/gallery/208273199/Gaming-App-Case-Study',
    linkLabel: 'View the full case study on Behance',
    galleryAllLabel: 'See all screens on Behance',
    tools: ['Figma'],
    role: 'UI/UX Designer',
    roleConfirm: false,
    summary:
      'A mobile gaming app case study. It brings all types of games into one app for download, with the main screens and flow designed in Figma. The full case study is on Behance.',
    visual: 'gallery',
    gallery: [
      { src: gaming01, caption: 'Screen 1', alt: 'Gaming app screen 1.' },
      { src: gaming02, caption: 'Screen 2', alt: 'Gaming app screen 2.' },
      { src: gaming03, caption: 'Screen 3', alt: 'Gaming app screen 3.' },
      { src: gaming04, caption: 'Screen 4', alt: 'Gaming app screen 4.' },
      { src: gaming05, caption: 'Screen 5', alt: 'Gaming app screen 5.' },
      { src: gaming06, caption: 'Screen 6', alt: 'Gaming app screen 6.' },
    ],
    mark: 'GAM',
  },
  {
    id: 'coffee-shop-website',
    num: '09',
    title: 'Coffee Shop Website Design',
    category: 'design',
    catLabel: 'Design',
    tone: 'orange',
    featured: true,
    link: 'https://www.behance.net/gallery/208908171/coffee-shop-website-design',
    linkLabel: 'View on Behance',
    galleryAllLabel: 'See all screens on Behance',
    tools: ['UI/UX', 'Figma'],
    role: 'UI/UX Designer',
    roleConfirm: false,
    summary:
      'UI/UX design for The Daily Drug coffee shop website. It covers the hero, about, values, menu and order flow, designed by me and developed and published by a friend.',
    visual: 'gallery',
    gallery: [
      { src: coffee01, caption: 'Screen 1', alt: 'Coffee shop screen 1.' },
      { src: coffee02, caption: 'Screen 2', alt: 'Coffee shop screen 2.' },
      { src: coffee03, caption: 'Screen 3', alt: 'Coffee shop screen 3.' },
      { src: coffee04, caption: 'Screen 4', alt: 'Coffee shop screen 4.' },
      { src: coffee05, caption: 'Screen 5', alt: 'Coffee shop screen 5.' },
      { src: coffee06, caption: 'Screen 6', alt: 'Coffee shop screen 6.' },
    ],
    mark: 'COF',
  },
]

export const expertiseAreas = [
  {
    num: '01',
    key: 'analytics',
    title: 'Data Analytics',
    tone: 'lilac',
    text: 'Turning raw numbers into clear decisions. I clean data with Python and Pandas, query databases with SQL and PostgreSQL, and build reports in Power BI and Excel.',
    tools: ['Python', 'SQL', 'PostgreSQL', 'Power BI', 'Excel', 'Pandas'],
    graphic: 'bars',
  },
  {
    num: '02',
    key: 'automation',
    title: 'AI & RPA Automation',
    tone: 'cobalt',
    text: 'Replacing repeated manual work with reliable flows. I build bots with IBM RPA, read documents with OCR and PDF extraction, and connect steps with Python and FastAPI.',
    tools: ['IBM RPA', 'Python', 'OCR', 'PDF extraction', 'FastAPI'],
    graphic: 'flow',
  },
  {
    num: '03',
    key: 'design',
    title: 'UI/UX & Creative Design',
    tone: 'orange',
    text: 'Design that looks like the brand and works for the user. I design interfaces in Figma and create brand visuals with Adobe Illustrator, Photoshop and Canva.',
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop', 'Canva', 'UI/UX'],
    graphic: 'shapes',
  },
]

// Tool pages. Each tool opens its own file with what I can do with it.
// The "what" lines are DRAFTS — check and edit freely.
export const toolkit = [
  {
    num: '01',
    name: 'Python',
    mark: 'Py',
    area: 'analytics',
    areaLabel: 'Data Analytics',
    tone: 'lilac',
    intro: 'My main language for data work and automation. I use it to clean data, read documents and connect steps.',
    what: [
      'Clean and reshape raw data for analysis.',
      'Read PDFs and documents and pull out the values I need.',
      'Automate repeated file and data tasks.',
      'Prepare clean tables for dashboards and reports.',
    ],
    projects: ['bgv-billing-validation', 'sap-hiring-rehire', 'salary-updation', 'bgv-analytics-dashboard'],
  },
  {
    num: '02',
    name: 'SQL',
    mark: 'SQL',
    area: 'analytics',
    areaLabel: 'Data Analytics',
    tone: 'lilac',
    intro: 'I use SQL to pull the right rows from a database and shape them for review.',
    what: [
      'Write SELECT, JOIN, GROUP BY and subqueries.',
      'Find mismatches and duplicate records in billing data.',
      'Prepare reporting tables for dashboards.',
    ],
    projects: ['bgv-analytics-dashboard'],
  },
  {
    num: '03',
    name: 'PostgreSQL',
    mark: 'Pg',
    area: 'analytics',
    areaLabel: 'Data Analytics',
    tone: 'lilac',
    intro: 'My database for storing and querying project data.',
    what: [
      'Store and organise data in tables.',
      'Query the database with SQL.',
      'Send clean query results to Power BI.',
    ],
    projects: ['bgv-analytics-dashboard'],
  },
  {
    num: '04',
    name: 'Power BI',
    mark: 'BI',
    area: 'analytics',
    areaLabel: 'Data Analytics',
    tone: 'lilac',
    intro: 'I use Power BI to turn a clean table into a dashboard people can read at a glance.',
    what: [
      'Build dashboards that show totals, trends and patterns.',
      'Add charts, filters and slicers for quick review.',
      'Highlight discrepancy records that need attention.',
    ],
    projects: ['bgv-analytics-dashboard'],
  },
  {
    num: '05',
    name: 'Excel',
    mark: 'XL',
    area: 'analytics',
    areaLabel: 'Data Analytics',
    tone: 'lilac',
    intro: 'Quick checks, reports and input sheets. Excel is often where the data comes in.',
    what: [
      'Organise, sort and filter data.',
      'Use formulas, lookups and pivot tables.',
      'Build quick reports and input sheets for automation.',
    ],
    projects: ['bgv-analytics-dashboard'],
  },
  {
    num: '06',
    name: 'Pandas',
    mark: 'Pd',
    area: 'analytics',
    areaLabel: 'Data Analytics',
    tone: 'lilac',
    intro: 'My Python library for cleaning and shaping tables before they reach a dashboard.',
    what: [
      'Clean messy tables: remove duplicates, fix types and handle missing values.',
      'Group, join and summarise data for analysis.',
      'Turn raw billing records into a tidy table for Power BI.',
    ],
    projects: ['bgv-analytics-dashboard'],
  },
  {
    num: '07',
    name: 'IBM RPA',
    mark: 'RPA',
    area: 'automation',
    areaLabel: 'AI & RPA Automation',
    tone: 'cobalt',
    intro: 'I build bots that repeat the same steps the same way, every time.',
    what: [
      'Build bots that repeat screen steps in the same order.',
      'Automate hiring, rehire and salary updates in SAP.',
      'Read billing documents, extract values and check them against rules.',
      'Run each flow with logs and error checks.',
    ],
    projects: ['bgv-billing-validation', 'sap-hiring-rehire', 'salary-updation'],
  },
  {
    num: '08',
    name: 'OCR',
    mark: 'OCR',
    area: 'automation',
    areaLabel: 'AI & RPA Automation',
    tone: 'cobalt',
    intro: 'OCR reads text from scanned bills and documents so the flow can use it.',
    what: [
      'Read text from scanned bills and documents.',
      'Pull key values like bill number, amount and date.',
      'Send extracted values to validation rules.',
    ],
    projects: ['bgv-billing-validation'],
  },
  {
    num: '09',
    name: 'PDF extraction',
    mark: 'PDF',
    area: 'automation',
    areaLabel: 'AI & RPA Automation',
    tone: 'cobalt',
    intro: 'I pull data out of PDF bills and forms and turn it into rows a flow or report can use.',
    what: [
      'Pull tables and fields from PDF bills and forms.',
      'Convert PDF data into structured rows for checks and dashboards.',
    ],
    projects: ['bgv-billing-validation'],
  },
  {
    num: '10',
    name: 'FastAPI',
    mark: 'API',
    area: 'automation',
    areaLabel: 'AI & RPA Automation',
    tone: 'cobalt',
    intro: 'I use FastAPI to connect a script or automation step to an app.',
    what: [
      'Expose data and automation steps as small API endpoints.',
      'Connect scripts to an app or another service.',
    ],
    projects: [],
  },
  {
    num: '11',
    name: 'Figma',
    mark: 'Fig',
    area: 'design',
    areaLabel: 'UI/UX & Creative Design',
    tone: 'orange',
    intro: 'My main space for website and app design, from first layout to hand-off.',
    what: [
      'Design website and app screens.',
      'Create wireframes, layouts and clickable prototypes.',
      'Set colour, type and spacing styles.',
      'Hand off clean designs to developers.',
    ],
    projects: ['two99-rebranding', 'juice-brand-website'],
  },
  {
    num: '12',
    name: 'UI/UX',
    mark: 'UX',
    area: 'design',
    areaLabel: 'UI/UX & Creative Design',
    tone: 'orange',
    intro: 'How I plan a screen before I make it look good.',
    what: [
      'Plan user flows and page structure.',
      'Turn requirements into clear screens.',
      'Check that screens are easy to read and use.',
    ],
    projects: ['juice-brand-website'],
  },
  {
    num: '13',
    name: 'Adobe Illustrator',
    mark: 'Ai',
    area: 'design',
    areaLabel: 'UI/UX & Creative Design',
    tone: 'orange',
    intro: 'My tool for vector design: logos, icons and brand graphics.',
    what: [
      'Create logos, icons and vector brand assets.',
      'Build brand colour and type systems.',
      'Design posters and promotional graphics.',
    ],
    projects: ['two99-rebranding', 'surabhi-makeover'],
  },
  {
    num: '14',
    name: 'Photoshop',
    mark: 'Ps',
    area: 'design',
    areaLabel: 'UI/UX & Creative Design',
    tone: 'orange',
    intro: 'I use Photoshop for image work and brand visuals.',
    what: [
      'Edit and retouch images.',
      'Create mockups and promotional visuals.',
      'Prepare brand graphics for print and social media.',
    ],
    projects: ['two99-rebranding', 'surabhi-makeover'],
  },
  {
    num: '15',
    name: 'Canva',
    mark: 'Cv',
    area: 'design',
    areaLabel: 'UI/UX & Creative Design',
    tone: 'orange',
    intro: 'Fast brand assets and reusable templates.',
    what: [
      'Design social posts and quick promotional assets.',
      'Build reusable templates for a brand.',
      'Make brand materials for fast delivery.',
    ],
    projects: ['surabhi-makeover'],
  },
  {
    num: '16',
    name: 'Word',
    mark: 'W',
    area: 'coordination',
    areaLabel: 'Project Coordination',
    tone: 'green',
    intro: 'I use Word to write project documents, reports and client notes.',
    what: [
      'Write project documents and meeting notes.',
      'Prepare reports and requirement documents.',
      'Share clean, formatted files with clients and developers.',
    ],
    projects: [],
  },
  {
    num: '17',
    name: 'PDF',
    mark: 'PDF',
    area: 'coordination',
    areaLabel: 'Project Coordination',
    tone: 'green',
    intro: 'I use PDF to share final documents that keep their layout.',
    what: [
      'Share final documents with a fixed layout.',
      'Send reports and approved files to clients.',
      'Keep a stable copy of project records.',
    ],
    projects: [],
  },
  {
    num: '18',
    name: 'PowerPoint',
    mark: 'P',
    area: 'coordination',
    areaLabel: 'Project Coordination',
    tone: 'green',
    intro: 'I use PowerPoint to present ideas, flows and project updates.',
    what: [
      'Present project updates and plans.',
      'Show flows, screens and process steps.',
      'Share clear summaries with clients and teams.',
    ],
    projects: [],
  },
]

export const experienceList = [
  {
    role: 'AI Automation Developer',
    current: true,
    company: 'Catnip Infotech Pvt. Ltd.',
    field: 'AI & RPA Automation',
    tone: 'cobalt',
    summary:
      'I work at the client place. I build AI and RPA automation flows with IBM RPA, Python, OCR and PDF extraction on billing, hiring and salary processes. In my first 3 months I also handled project coordination: project documents, client requirements and follow-up with the developers.',
  },
  {
    role: 'Graphic Designer',
    company: 'Brandzone Design Institute',
    field: 'Design',
    tone: 'orange',
    period: '2025',
  },
  {
    role: 'UI/UX Design Intern',
    company: 'Vinsup Infotech Pvt. Ltd.',
    field: 'Design',
    tone: 'orange',
    period: '2024',
  },
]

export const educationList = [
  { label: 'Degree', name: 'B.Sc. Computer Science', tone: 'lilac' },
  { label: 'Diploma', name: 'PGDCA', tone: 'cobalt' },
]

export const certificationList = [
  { label: 'Certification', name: 'UI/UX', tone: 'orange' },
  { label: 'Certification', name: 'Graphic Design', tone: 'lilac' },
  { label: 'Certification', name: 'English Typewriting', tone: 'cobalt' },
  { label: 'Certification', name: 'Tamil Typewriting', tone: 'orange' },
]
