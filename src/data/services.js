export const company = {
  name: 'Webxplore Technologies',
  tagline: 'We design, build and grow digital products that move your business forward.',
  email: 'hello@webxploretechnologies.com',
  phone: '+91 12345 67890',
  phoneHref: 'tel:+911234567890',
  whatsapp: 'https://wa.me/911234567890?text=Hi%20Webxplore Technologies%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  address: 'Sector 62, Noida, Uttar Pradesh 201309, India',
  timing: 'Mon – Sat: 10:00 AM – 7:00 PM IST',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'Linkedin' },
    { label: 'Twitter / X', href: 'https://x.com/', icon: 'Twitter' },
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'Instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'Facebook' },
  ],
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', dropdown: true },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Process', to: '/process' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
]

const defaultProcess = [
  { title: 'Discovery call', text: 'We learn your goals, audience and constraints before proposing anything.' },
  { title: 'Scope & plan', text: 'A clear roadmap with milestones, timelines and a fixed, transparent quote.' },
  { title: 'Design & build', text: 'Iterative sprints with weekly demos so you always see real progress.' },
  { title: 'Test & launch', text: 'Cross-device QA, performance tuning and a smooth, monitored go-live.' },
  { title: 'Support & grow', text: 'Maintenance, analytics reviews and improvements long after launch.' },
]

export const services = [
  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    icon: 'Globe',
    short: 'Fast, conversion-focused business websites that look sharp on every screen.',
    intro:
      'Your website is the first impression and the hardest-working salesperson you have. We design and develop custom websites that load fast, rank well and turn visitors into enquiries.',
    features: [
      'Custom, brand-led design — no recycled templates',
      'Mobile-first, fully responsive layouts',
      'Speed-optimised code and image delivery',
      'Built-in on-page SEO foundations',
      'Easy content management for your team',
      'Analytics, forms and CRM integrations',
    ],
    benefits: [
      'A professional presence that builds instant trust',
      'More enquiries from the traffic you already have',
      'Lower bounce rates thanks to fast load times',
      'A scalable base you can grow without rebuilding',
    ],
    tech: ['React', 'Next-ready', 'Tailwind CSS', 'Node.js', 'Headless CMS', 'Vercel'],
    faqs: [
      { q: 'How long does a business website take?', a: 'Most brochure-style websites launch in 3 to 5 weeks. Larger sites with custom features usually take 6 to 10 weeks, and we confirm a firm timeline after discovery.' },
      { q: 'Will I be able to update content myself?', a: 'Yes. We connect a simple content editor so your team can change text, images and blog posts without touching code.' },
      { q: 'Do you provide hosting and maintenance?', a: 'We can set up reliable hosting and offer monthly maintenance plans covering updates, backups, security checks and small changes.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'wordpress-development',
    title: 'WordPress Development',
    icon: 'LayoutTemplate',
    short: 'Custom themes, plugins and WooCommerce builds on the world’s most flexible CMS.',
    intro:
      'WordPress powers a huge share of the web for good reason. Our developers build custom themes and plugins that are lightweight, secure and easy for your team to manage.',
    features: [
      'Custom theme development from scratch',
      'Elementor and Gutenberg block builds',
      'Custom plugin and API integrations',
      'WooCommerce store setup',
      'Migration, speed and security hardening',
      'Multilingual and membership sites',
    ],
    benefits: [
      'Full control over content without developer dependency',
      'Huge ecosystem for rapid feature additions',
      'Search-friendly structure out of the box',
      'Lower long-term cost of ownership',
    ],
    tech: ['WordPress', 'PHP', 'WooCommerce', 'Elementor', 'ACF', 'MySQL'],
    faqs: [
      { q: 'Can you redesign my existing WordPress site?', a: 'Yes. We audit what you have, keep the content that performs, and rebuild the design and performance layer without losing your SEO equity.' },
      { q: 'Is WordPress secure enough for my business?', a: 'With hardened configuration, regular updates, limited plugins and daily backups, WordPress is a secure platform for businesses of all sizes.' },
      { q: 'Do you build custom plugins?', a: 'We do. If an off-the-shelf plugin does not fit your workflow, we build a purpose-made one that stays light and maintainable.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'react-js-development',
    title: 'React.js Development',
    icon: 'Atom',
    short: 'Interactive web applications and dashboards engineered for speed and scale.',
    intro:
      'From marketing sites to complex dashboards, we build React applications with clean architecture, reusable components and a focus on performance and maintainability.',
    features: [
      'Single-page and multi-page React applications',
      'State management with Redux Toolkit or Context',
      'REST and GraphQL API integration',
      'Reusable component libraries',
      'Authentication and role-based access',
      'Unit and integration testing',
    ],
    benefits: [
      'Snappy, app-like experiences in the browser',
      'Components you can reuse across products',
      'Easier hiring and long-term maintenance',
      'Smooth path to mobile with React Native',
    ],
    tech: ['React 18', 'Vite', 'Redux Toolkit', 'React Router', 'Tailwind CSS', 'Framer Motion'],
    faqs: [
      { q: 'When is React the right choice?', a: 'React shines when your product has a lot of interactivity, dashboards, real-time data or complex user flows that a basic CMS cannot handle well.' },
      { q: 'Will my React site be SEO friendly?', a: 'Yes. We use pre-rendering or server-side rendering where search visibility matters, plus proper metadata and clean URLs.' },
      { q: 'Can you take over an existing React codebase?', a: 'We regularly audit, refactor and extend existing projects. We start with a code review and an honest plan before touching anything.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    icon: 'ShoppingCart',
    short: 'Online stores with smooth checkout, payments and inventory that sell around the clock.',
    intro:
      'We build online stores designed around how customers actually shop — quick browsing, trusted checkout and a back office that makes running the store easy.',
    features: [
      'Shopify, WooCommerce and custom storefronts',
      'Secure payment gateway integration',
      'Inventory, order and shipping workflows',
      'Product filters, search and recommendations',
      'Coupons, bundles and subscription options',
      'Abandoned cart and email automation',
    ],
    benefits: [
      'Higher conversion with friction-free checkout',
      'Less manual work with automated order handling',
      'Ready to scale from 50 to 50,000 products',
      'Clear sales analytics for better decisions',
    ],
    tech: ['Shopify', 'WooCommerce', 'Razorpay', 'Stripe', 'React', 'Node.js'],
    faqs: [
      { q: 'Which platform should I choose for my store?', a: 'Shopify suits fast launches and simple catalogues, WooCommerce suits content-led stores, and custom builds suit unique workflows. We recommend after understanding your catalogue and budget.' },
      { q: 'Can you integrate Indian payment gateways?', a: 'Yes. We integrate Razorpay, PayU, Cashfree, UPI and international gateways such as Stripe and PayPal.' },
      { q: 'Do you migrate products from my old store?', a: 'We migrate products, customers and order history with careful mapping and testing so nothing is lost.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    icon: 'Smartphone',
    short: 'Cross-platform iOS and Android apps with native-feeling performance.',
    intro:
      'We turn ideas into polished mobile apps for iOS and Android. Our cross-platform approach gets you to market faster without compromising on experience.',
    features: [
      'Cross-platform apps with React Native',
      'Clean, thumb-friendly interface design',
      'Push notifications and in-app messaging',
      'Offline mode and secure data sync',
      'App Store and Play Store submission',
      'Post-launch updates and monitoring',
    ],
    benefits: [
      'One codebase for both major platforms',
      'Faster time to market and lower cost',
      'Direct engagement through notifications',
      'Scalable foundation for new features',
    ],
    tech: ['React Native', 'Expo', 'Firebase', 'Node.js', 'REST APIs', 'TypeScript'],
    faqs: [
      { q: 'Native or cross-platform — which is better?', a: 'For most business apps, cross-platform delivers the same user experience at a lower cost and faster pace. We recommend native only for hardware-heavy or graphics-intensive products.' },
      { q: 'Do you handle store publishing?', a: 'Yes. We prepare listings, screenshots, compliance details and handle submission to both stores.' },
      { q: 'Can the app connect to my existing systems?', a: 'Yes. We integrate with your website, CRM, ERP or any system that exposes an API.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: 'PenTool',
    short: 'Research-backed interfaces that feel effortless and keep users coming back.',
    intro:
      'Great design is more than good looks. We map user journeys, prototype ideas quickly and craft interfaces that are intuitive, accessible and on-brand.',
    features: [
      'User research and journey mapping',
      'Wireframes and clickable prototypes',
      'High-fidelity UI design in Figma',
      'Design systems and component libraries',
      'Usability testing and iteration',
      'Accessibility-first approach (WCAG)',
    ],
    benefits: [
      'Fewer development reworks and lower costs',
      'Higher conversion and user satisfaction',
      'Consistent brand experience across touchpoints',
      'Decisions backed by real user behaviour',
    ],
    tech: ['Figma', 'FigJam', 'Maze', 'Lottie', 'Storybook', 'Design Tokens'],
    faqs: [
      { q: 'Do you design only or also develop?', a: 'Both. You can hire us for design alone, or let the same team carry the design through to development so nothing is lost in translation.' },
      { q: 'What do I receive at the end?', a: 'Editable Figma files, a documented design system, clickable prototypes and developer-ready specifications.' },
      { q: 'How many revisions are included?', a: 'We work in structured review rounds at each stage, so feedback is incorporated early rather than at the end.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'seo-services',
    title: 'SEO Services',
    icon: 'Search',
    short: 'Technical, on-page and content SEO that earns lasting organic growth.',
    intro:
      'We help the right customers find you on Google. Our SEO approach combines technical fixes, content strategy and authority building to drive sustainable traffic.',
    features: [
      'Full technical SEO audit and fixes',
      'Keyword research and content planning',
      'On-page optimisation and schema markup',
      'Local SEO and Google Business Profile',
      'Quality link building and outreach',
      'Monthly ranking and traffic reports',
    ],
    benefits: [
      'Steady, compounding organic traffic',
      'Lower acquisition cost than paid ads',
      'Visibility among high-intent searchers',
      'Transparent reporting you can understand',
    ],
    tech: ['Google Search Console', 'GA4', 'Ahrefs', 'Screaming Frog', 'Schema.org', 'PageSpeed'],
    faqs: [
      { q: 'How long until I see SEO results?', a: 'Early improvements often appear within 8 to 12 weeks, while significant growth typically builds over 4 to 6 months of consistent work.' },
      { q: 'Do you guarantee first-page rankings?', a: 'No honest agency can guarantee rankings. We commit to a clear plan, transparent reporting and measurable improvement in visibility and leads.' },
      { q: 'Can you do SEO for my existing website?', a: 'Yes. We start with an audit of your current site and prioritise the changes with the biggest impact.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    icon: 'Share2',
    short: 'Content and campaigns that build community and turn followers into customers.',
    intro:
      'We craft social media strategies that match your brand voice and audience. From content calendars to paid campaigns, we keep your brand present and engaging.',
    features: [
      'Platform strategy and content calendars',
      'Post, reel and carousel design',
      'Community management and replies',
      'Paid social campaigns on Meta and LinkedIn',
      'Influencer and partnership outreach',
      'Monthly performance insights',
    ],
    benefits: [
      'Consistent brand presence without the effort',
      'Stronger audience trust and loyalty',
      'Measurable leads from social channels',
      'Content that is reusable across channels',
    ],
    tech: ['Meta Business Suite', 'LinkedIn Ads', 'Canva', 'Buffer', 'Notion', 'Analytics'],
    faqs: [
      { q: 'Which platforms should my business be on?', a: 'It depends on where your customers spend time. B2B usually favours LinkedIn, while consumer brands often do better on Instagram and Facebook.' },
      { q: 'Do you create the content too?', a: 'Yes. Our team handles copywriting, graphics and short video, and shares a monthly calendar for your approval.' },
      { q: 'How do you measure success?', a: 'We track reach, engagement, website clicks and leads, and report them monthly against agreed goals.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    icon: 'Megaphone',
    short: 'Integrated campaigns across search, social and email focused on measurable ROI.',
    intro:
      'We combine paid media, content and email into one coordinated strategy so every rupee you spend is tracked, tested and optimised toward real business outcomes.',
    features: [
      'Google Ads and Meta Ads management',
      'Landing page design and A/B testing',
      'Email marketing and automation',
      'Conversion tracking and attribution',
      'Retargeting and funnel optimisation',
      'Detailed dashboards and reporting',
    ],
    benefits: [
      'Faster lead flow while SEO matures',
      'Clear visibility on cost per lead',
      'Campaigns optimised with live data',
      'One team accountable for the full funnel',
    ],
    tech: ['Google Ads', 'Meta Ads', 'GA4', 'Mailchimp', 'HubSpot', 'Looker Studio'],
    faqs: [
      { q: 'What budget do I need to start?', a: 'We design plans around your goals. Many clients begin with a modest test budget and scale spending once results are proven.' },
      { q: 'Do I own my ad accounts?', a: 'Always. Accounts, data and creative stay under your ownership and you have full access at any time.' },
      { q: 'How often will I get reports?', a: 'You receive a live dashboard plus a monthly review call covering performance and next steps.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    icon: 'Code2',
    short: 'Tailor-made web platforms, portals and internal tools built around your workflow.',
    intro:
      'When off-the-shelf tools slow you down, we build software that fits your exact process — from booking platforms and portals to internal dashboards and automation.',
    features: [
      'Business process analysis and architecture',
      'Admin dashboards and customer portals',
      'Booking, ERP and CRM style systems',
      'Third-party and legacy integrations',
      'Secure authentication and permissions',
      'Cloud deployment and monitoring',
    ],
    benefits: [
      'Software shaped exactly to how you work',
      'Fewer manual tasks and spreadsheets',
      'Full ownership of your product and data',
      'Room to evolve as your business grows',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Docker', 'AWS'],
    faqs: [
      { q: 'How do you price custom software?', a: 'After discovery we provide a phased estimate with clear deliverables so you can start with an MVP and expand step by step.' },
      { q: 'Who owns the source code?', a: 'You do. On completion, all code and documentation are transferred to you.' },
      { q: 'Can you work with our internal team?', a: 'Yes. We can run as a fully managed team or collaborate alongside your developers.' },
    ],
    process: defaultProcess,
  },
  {
    slug: 'ai-solutions',
    title: 'AI Solutions',
    icon: 'Bot',
    short: 'Chatbots, automation and AI features that save time and improve customer experience.',
    intro:
      'We help businesses apply AI where it genuinely pays off — customer support assistants, document processing, lead qualification and workflow automation.',
    features: [
      'AI chatbots trained on your content',
      'Workflow and document automation',
      'Lead qualification and routing',
      'Smart search and recommendations',
      'Integration with CRMs and helpdesks',
      'Usage monitoring and safe guardrails',
    ],
    benefits: [
      'Round-the-clock customer responses',
      'Hours saved on repetitive tasks',
      'Faster lead follow-up',
      'Practical AI with clear business value',
    ],
    tech: ['LLM APIs', 'Python', 'Node.js', 'Vector Databases', 'n8n', 'Zapier'],
    faqs: [
      { q: 'Will AI replace my team?', a: 'The goal is to remove repetitive work so your team can focus on higher-value tasks, not to replace the people your customers trust.' },
      { q: 'Is my data safe?', a: 'We design with privacy in mind, limit data exposure, and choose providers and settings that fit your compliance needs.' },
      { q: 'Can you start small?', a: 'Yes. We recommend a focused pilot on one workflow, measure the result, then expand.' },
    ],
    process: defaultProcess,
  },
]

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug)

export const processSteps = [
  { title: 'Discovery', icon: 'Compass', text: 'We start with a deep-dive into your business, audience, competitors and goals so every decision that follows is grounded in facts.', points: ['Stakeholder interviews', 'Competitor review', 'Goal and KPI definition'] },
  { title: 'Planning', icon: 'ClipboardList', text: 'We turn insights into a roadmap — sitemap, feature list, technology choices, timeline and a transparent quote.', points: ['Sitemap and scope', 'Tech stack selection', 'Milestones and timeline'] },
  { title: 'UI/UX Design', icon: 'PenTool', text: 'Wireframes, prototypes and high-fidelity designs shaped around real user journeys and your brand identity.', points: ['Wireframes', 'Clickable prototype', 'Brand-led visual design'] },
  { title: 'Development', icon: 'Code2', text: 'Clean, modular code built in short sprints with regular demos, so you stay in the loop and can steer early.', points: ['Component-based builds', 'Weekly progress demos', 'Version-controlled code'] },
  { title: 'Testing', icon: 'ShieldCheck', text: 'Cross-browser, cross-device and performance testing, plus accessibility and security checks before anything goes live.', points: ['Device and browser QA', 'Speed optimisation', 'Security review'] },
  { title: 'Launch', icon: 'Rocket', text: 'A planned, monitored go-live with redirects, analytics and search console set up from the first day.', points: ['Deployment and DNS', 'Analytics setup', 'Launch-day monitoring'] },
  { title: 'Support', icon: 'LifeBuoy', text: 'We stay with you after launch with maintenance, improvements and performance reviews as your business grows.', points: ['Updates and backups', 'Priority support', 'Growth recommendations'] },
]

export const values = [
  { icon: 'ShieldCheck', title: 'Integrity', text: 'We say what we will do, price it honestly and deliver it on time.' },
  { icon: 'Gauge', title: 'Craft', text: 'We care about the details — typography, spacing, speed and clean code.' },
  { icon: 'Compass', title: 'Clarity', text: 'Plain-language communication with no jargon and no surprises.' },
  { icon: 'LineChart', title: 'Results', text: 'Every design decision is tied to a business outcome we can measure.' },
]

export const team = [
  { name: 'Aarav Mehta', role: 'Founder & Lead Developer', bio: 'Eight years building scalable React and Node products for growing businesses.' },
  { name: 'Riya Kapoor', role: 'Head of Design', bio: 'Leads UI/UX and brand design with a focus on clarity and conversion.' },
  { name: 'Kabir Singh', role: 'SEO & Growth Lead', bio: 'Turns search data and campaigns into steady, measurable lead growth.' },
  { name: 'Sneha Joshi', role: 'Project Manager', bio: 'Keeps every project on schedule with clear milestones and weekly updates.' },
]
