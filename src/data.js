// ✏️ Saara content yahin se edit karein

// Client ki di hui contact details
export const CONTACT = {
  whatsapp: '919310925111',            // Book Demo form + WhatsApp button isi number par jaate hain
  whatsappDisplay: '+91-9310925111',
  phones: [
    { label: 'Mobile', display: '+91-9105150100', tel: '+919105150100' },
    { label: 'Mobile', display: '+91-9105601005', tel: '+919105601005' },
    { label: 'Landline', display: '0120-4944840', tel: '+911204944840' },
  ],
  email: 'info@laraspro.com',
  addressLabel: 'Office',
  mapQuery: 'Hindi Khabar News Office Complex, G-9, Sector 63, Noida, Uttar Pradesh 201309',   // Google Map isi se banta hai
  address: '#204, 2nd Floor, Hindi Khabar News Office Complex, G-9, Sector 63, Noida, Uttar Pradesh 201309',
};

// Unsplash images (client ke diye link se). Badalni ho to sirf photo ID badlein.
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const IMG = {
  hero: u('1582719471384-894fbb16e074', 1800),
  // Hero ki moving photos (Vetveda jaisa banner). Photo badalni ho to yahan ID badlein.
  heroSlides: [
    u('1582719471384-894fbb16e074', 1800), // lab professional
    u('1760074032551-fef8992ca72d', 1800), // scientists examining blood sample
    u('1758206523917-ebcf4a571e60', 1800), // liquid being transferred into a vial
    u('1771169084487-4c9d3c6a1ef2', 1800), // test tubes with colourful liquids
    u('1758206523685-6e69f80a11ba', 1800), // preparing a medical sample
  ],
  aboutMain: '/images/team-meeting.jpg',   // client image
  code: '/images/code-laptop.jpg',          // client image
  devDark: '/images/dev-dark.jpg',          // client image
  understand: u('1758518730151-cf64fddb4f0a', 1000), // "Understand." card — modern office meeting
  customize: u('1531973576160-7125cd663d86', 1000),  // "Customize." card — team working in open office
  team: u('1556761175-4b46a572b786', 1000),
  aboutLab: u('1630959305790-4c956ce6c0b6', 700),
  vision: u('1630959305790-4c956ce6c0b6', 1000),   // Our Vision card ki photo
  support: u('1712159018726-4564d92f3ec2', 900),
  approach: u('1759884247387-a5d791ffb2bc', 1000),
  cta: u('1758685848543-5c8ba81bc822', 1800),
  b2c: u('1579154341184-22069e4614d2', 1000),
  b2b: u('1655210913810-33acfa96d1e6', 1000),        // automated lab analyzer (high-volume chains)
  hospital: u('1579154204601-01588f351e67', 1000),   // hospital lab
  collection: u('1615461066159-fea0960485d5', 1000), // blood sample collection
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solutions', href: '#solutions', dropdown: true },
  { label: 'Features', href: '#features' },
  { label: 'Industries', href: '#industries' },
  { label: 'Customization', href: '#customization' },
  { label: 'Contact Us', href: '#contact' },
];

export const HERO = {
  eyebrow: 'A New Venture by Saralpro Technologies Pvt Ltd',
  titleA: 'Transform Your Diagnostic Lab with ',
  titleB: 'Intelligent LIMS',
  titleC: ' Software',
  sub: 'Your laboratory deserves more than just reporting software. It deserves a complete digital ecosystem.',
  text: 'Laraspro Technology delivers advanced Laboratory Information Management System (LIMS) solutions that simplify laboratory operations, automate pathology reporting, connect medical devices, and improve the overall diagnostic experience.',
  promise: 'We understand your requirements, identify your operational challenges, and deliver handcrafted software solutions that work for your business.',
  strip: ['Smarter Diagnostics.', 'Simplified Operations.', 'Better Healthcare.'],
  intro: 'Advanced LIMS and Pathology Reporting Software designed to empower diagnostic laboratories with intelligent automation, seamless integrations, and customized digital solutions.',
  who: 'Whether you operate an independent pathology lab, a diagnostic centre, a hospital laboratory, or a multi-location diagnostic chain, we build technology around the way you work.',
};

export const ABOUT = {
  title: 'Technology That Understands Your Laboratory',
  paras: [
    'Laraspro Technology is a healthcare technology venture by Saralpro Technologies Pvt Ltd, headquartered in Noida, India. We are on a mission to transform how diagnostic laboratories manage their daily operations through smart, scalable, and intelligent software solutions.',
    'We believe that every diagnostic laboratory, irrespective of its size, location, or business volume, deserves access to advanced technology.',
    "Our approach is different. We don't believe in forcing laboratories to adjust their operations according to rigid software systems. Instead, we understand your existing workflows, study your business requirements, identify operational pain points, and develop customized solutions that fit your laboratory's unique needs.",
  ],
  flowIntro: 'From patient registration and sample collection to medical device integration, automated report generation, online payments, and business management, LarasPro-LIMS brings everything together on one intelligent platform.',
  flowBrand: 'LarasPro-LIMS',
  flow: [
    { label: 'Patient Registration', icon: 'UserPlus' },
    { label: 'Sample Collection', icon: 'TestTube' },
    { label: 'Device Integration', icon: 'Cable' },
    { label: 'Automated Reports', icon: 'FileCheck' },
    { label: 'Online Payments', icon: 'CreditCard' },
    { label: 'Business Management', icon: 'BarChart3' },
  ],
};

export const SOLUTIONS = [
  { icon: 'Layers', title: 'Advanced LIMS Software', text: 'Manage your entire laboratory workflow through one integrated platform. From patient registration and sample accessioning to testing, verification, billing, and report delivery.' },
  { icon: 'FileText', title: 'Smart Pathology Reporting', text: 'Generate professional, accurate, and easy-to-understand pathology reports with intelligent report templates, automated data handling, customizable formats, and digital report sharing.' },
  { icon: 'Cable', title: 'Medical Device Integrations', text: 'Connect compatible laboratory analyzers and diagnostic equipment with your LIMS to minimize manual data entry, streamline workflows, and reduce transcription errors.' },
  { icon: 'SlidersHorizontal', title: 'On-Demand Customization', text: 'Every laboratory is different. We offer requirement-based customization to align the software with your reporting formats, workflows, operational processes, and business model.' },
  { icon: 'UserRound', title: 'Dedicated Account Manager', text: 'Get personalized assistance through a dedicated account manager who understands your requirements, coordinates your support needs, and helps you make the most of the platform.' },
  { icon: 'CreditCard', title: 'Integrated Payment Gateway for B2B', text: 'Simplify business transactions with digital payment facilities for corporate clients, referring doctors, collection partners, and business associates.' },
  { icon: 'MessageCircle', title: 'WhatsApp Integration', text: 'Keep patients and business partners connected through WhatsApp-based communication for report notifications, updates, and other supported interactions.' },
];

export const REPORTING = {
  title: 'Reports That Communicate Better',
  intro: 'A pathology report is more than a collection of test values. It is an important part of the diagnostic journey. Laraspro\'s Smart Reporting capabilities are designed to make report generation more efficient, organized, and professional.',
  points: [
    'Intelligent and customizable report templates',
    'Automated transfer of compatible analyzer data',
    'Consistent report formatting',
    'Digital report generation and sharing',
    'Test-wise reference ranges and configurable reporting parameters',
    'Professional branding with laboratory-specific report formats',
    'Streamlined report review and authorization workflows',
  ],
  goal: 'Help laboratories spend less time managing paperwork and more time delivering quality diagnostic services.',
};

export const INDUSTRIES = {
  intro: "We understand that a single-owner pathology laboratory has different requirements from a multi-city diagnostic chain. That's why Laraspro offers solutions for different business models.",
  list: [
    {
      key: 'b2c', icon: 'FlaskConical', tag: 'B2C', title: 'Independent Diagnostic Laboratories', img: 'b2c',
      text: 'An efficient and affordable digital platform for standalone pathology labs and diagnostic centres.',
      points: ['Patient registration and billing', 'Sample management', 'Automated pathology reporting', 'WhatsApp report notifications', 'Daily operational management'],
    },
    {
      key: 'b2b', icon: 'Network', tag: 'B2B', title: 'Diagnostic Chains & Multi-Branch Laboratories', img: 'b2b',
      text: 'Scalable technology for diagnostic businesses managing multiple centres, branches, and collection points.',
      points: ['Centralized laboratory management', 'Multi-branch operational visibility', 'Business and partner management', 'Payment gateway integration', 'Customized reporting and workflows'],
    },
    {
      key: 'hosp', icon: 'Hospital', tag: 'Hospitals', title: 'Hospitals & Healthcare Institutions', img: 'hospital',
      text: 'Integrated laboratory management solutions for hospitals and healthcare organizations seeking better coordination between diagnostic operations and healthcare services.',
      points: [],
    },
    {
      key: 'coll', icon: 'MapPinned', tag: 'Franchise', title: 'Collection Centres & Franchise Networks', img: 'collection',
      text: 'Simplify sample collection, patient registration, referral coordination, and reporting through connected digital workflows.',
      points: [],
    },
  ],
};

export const WHY = {
  title: "We Don't Just Sell Software. We Build Solutions Around Your Business.",
  intro: 'What makes Laraspro different is our commitment to understanding the people behind every diagnostic laboratory.',
  rows: [
    ['Requirement-based development', 'Software that fits your workflow'],
    ['Advanced LIMS technology', 'Better operational efficiency'],
    ['Medical device integrations', 'Reduced manual data entry'],
    ['Dedicated account manager', 'Personalized support'],
    ['WhatsApp integration', 'Better communication'],
    ['B2B payment integration', 'Simplified collections'],
    ['On-demand customization', 'Flexibility as you grow'],
    ['Smart reporting', 'Professional report delivery'],
  ],
  philosophy: ['Your challenges define our solutions.', 'Your growth defines our success.'],
};

export const VISION = {
  vision: {
    lead: 'To make advanced healthcare technology accessible to every healthcare centre and diagnostic laboratory across every tier of city in the South Asian subcontinent.',
    text: 'We envision a future where geographical location, business size, and infrastructure limitations never become barriers to accessing modern diagnostic technology. From metropolitan diagnostic chains to independent laboratories in emerging cities and smaller towns, we want every healthcare provider to benefit from digital transformation.',
  },
  mission: {
    lead: 'To empower diagnostic laboratories through intelligent, affordable, scalable, and customized LIMS solutions.',
    points: [
      'Understand the real operational challenges of diagnostic laboratories.',
      'Develop handcrafted software solutions based on actual client requirements.',
      'Make advanced laboratory technology accessible to Tier 1, Tier 2, Tier 3, and smaller cities.',
      'Simplify diagnostic workflows through automation and integration.',
      'Build long-term relationships through dedicated support and continuous innovation.',
      'Contribute to a digitally connected healthcare ecosystem across South Asia.',
    ],
  },
};

export const APPROACH = {
  title: 'Software Built Around Your Requirements',
  intro: "We don't believe in one-size-fits-all software. Our implementation approach is based on collaboration and understanding.",
  steps: [
    { icon: 'Search', title: 'Understand Your Business', text: "We begin by understanding your laboratory's business model, workflow, reporting requirements, and operational challenges." },
    { icon: 'Crosshair', title: 'Identify Your Pain Points', text: 'We identify bottlenecks in sample handling, reporting, billing, device connectivity, communication, and business management.' },
    { icon: 'PenTool', title: 'Design Your Solution', text: 'Our team plans the right software configuration and customization based on your requirements.' },
    { icon: 'Plug', title: 'Implement & Integrate', text: 'We help implement the solution, configure workflows, and integrate compatible medical devices and third-party services.' },
    { icon: 'Sprout', title: 'Support & Grow Together', text: 'Your dedicated account manager helps coordinate ongoing support, improvements, and evolving requirements.' },
  ],
};

export const TRIO = [
  { word: 'Understand.', img: 'understand', text: "We begin by understanding your laboratory's business model, workflow, reporting requirements, and operational challenges." },
  { word: 'Customize.', img: 'customize', text: 'Our team plans the right software configuration and customization based on your requirements.' },
  { word: 'Deliver.', img: 'devDark', text: 'We help implement the solution, configure workflows, and integrate compatible medical devices and third-party services.' },
];

export const HUB = {
  eyebrow: 'Medical Device Integrations',
  title: 'Everything Together on',
  highlight: 'One Intelligent Platform',
  text: 'Connect compatible laboratory analyzers and diagnostic equipment with your LIMS to minimize manual data entry, streamline workflows, and reduce transcription errors.',
  core: 'LarasPro LIMS',
  left: [
    { label: 'Lab Analyzers', icon: 'Cpu' },
    { label: 'Diagnostic Equipment', icon: 'Microscope' },
    { label: 'Sample Management', icon: 'TestTube' },
    { label: 'Collection Centres', icon: 'MapPinned' },
    { label: 'Referring Doctors', icon: 'Stethoscope' },
    { label: 'Multi-Branch', icon: 'Network' },
  ],
  right: [
    { label: 'Smart Reports', icon: 'FileText' },
    { label: 'WhatsApp', icon: 'MessageCircle' },
    { label: 'Billing', icon: 'Receipt' },
    { label: 'B2B Payment Gateway', icon: 'CreditCard' },
    { label: 'Online Payments', icon: 'Wallet' },
    { label: 'Corporate Clients', icon: 'Building2' },
  ],
};

export const MARQUEE = ['Advanced LIMS', 'Smart Reporting', 'Medical Device Integrations', 'On-Demand Customization', 'Dedicated Account Manager', 'B2B Payment Gateway', 'WhatsApp Integration', 'Customized Healthcare Technology'];

export const PROMISE_INTRO = 'At Laraspro Technology, we focus on delivering technology that is:';

export const PROMISE = [
  { icon: 'BrainCircuit', title: 'Intelligent', text: 'Automating repetitive laboratory tasks.' },
  { icon: 'TrendingUp', title: 'Scalable', text: 'Supporting business expansion and growing workloads.' },
  { icon: 'Shuffle', title: 'Flexible', text: 'Adapting to different laboratory workflows.' },
  { icon: 'Link2', title: 'Connected', text: 'Integrating medical devices and digital communication channels.' },
  { icon: 'Globe2', title: 'Accessible', text: 'Making advanced software available to laboratories across different city tiers.' },
  { icon: 'HeartHandshake', title: 'Client Centric', text: 'Prioritizing real-world requirements over unnecessary complexity.' },
];

export const FINAL_CTA = {
  title: 'Your Laboratory Deserves Smarter Technology.',
  sub: "Let's Build Your Digital Diagnostic Ecosystem Together.",
  text: 'Whether you are starting a new diagnostic centre, upgrading your existing pathology software, or managing a growing diagnostic chain, Laraspro Technology is ready to help.',
  line: "Tell us your challenges. We'll help you find the right solution.",
};

export const LAB_TYPES = [
  'Independent Pathology Lab',
  'Diagnostic Chain / Multi-Branch',
  'Hospital Laboratory',
  'Collection Centre / Franchise',
  'Starting a New Lab',
];
