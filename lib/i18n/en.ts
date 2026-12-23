import type { Dictionary } from './dictionary';
import { companyEn } from './company';

const en: Dictionary = {
  meta: { localeName: 'English', htmlLang: 'en' },
  brand: { name: 'DAMASAVERO', tagline: 'AI Automation & Business Systems' },
  nav: [
    { label: 'Overview', href: '/' },
    { label: 'Who We Are', href: '/about' },
    { label: 'Capabilities', href: '/services' },
    { label: 'Articles', href: '/articles' },
    { label: 'Contact', href: '/contact' },
    { label: 'Book a Consultation', href: '/contact' },
  ],
  actions: {
    bookConsultation: 'Book a Free Consultation',
    exploreServices: 'Explore Services',
    learnMore: 'Learn More',
    getStarted: 'Get Started',
    viewAllServices: 'View All Services',
    viewAllCaseStudies: 'View All Case Studies',
    viewAllPricing: 'See Full Pricing',
    viewAllFaqs: 'View All FAQs',
    backToServices: 'Back to Services',
    contactUs: 'Contact Us',
    menu: 'Menu',
    closeMenu: 'Close menu',
    switchTo: 'العربية',
  },
  language: { en: 'EN', ar: 'AR', switchLabel: 'Switch language' },
  footer: {
    description: 'AI Automation & Business Systems',
    navTitle: 'Navigation',
    servicesTitle: 'Services',
    legalTitle: 'Legal',
    contactTitle: 'Contact',
    followTitle: 'Follow',
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
    rights: 'All rights reserved.',
  },
  home: {
    hero: {
      eyebrow: 'AI Automation · Business Systems · Dubai, UAE',
      title: 'Complexity ends here.',
      titleAccent: 'Intelligence takes over.',
      subtitle:
        'We build AI voice agents, CRM and lead automation, workflow systems and custom integrations for businesses — based in Dubai, working across the UAE and worldwide.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Explore Services',
      stat1Value: '80%',
      stat1Label: 'Manual Work Reduced',
      stat2Value: '3×',
      stat2Label: 'Faster Operations',
      stat3Value: '16+',
      stat3Label: 'Processes Automated',
    },
    tools: {
      eyebrow: 'Integrations',
      title: 'One ecosystem. Every system in sync.',
      subtitle:
        'One governed automation layer across the AI, communication, revenue and operations tools your teams already use.',
      operatingLayer: 'One operating layer',
      items: [
        'OpenAI',
        'Anthropic',
        'n8n',
        'Make',
        'Zapier',
        'Vapi',
        'ElevenLabs',
        'Gmail',
        'Google Calendar',
        'WhatsApp',
        'Slack',
        'HubSpot',
        'Salesforce',
        'Stripe',
      ],
    },
    capabilities: {
      eyebrow: 'Capabilities',
      title: 'What we build',
      items: [
        {
          index: '01',
          title: 'Intelligent operations infrastructure',
          summary:
            'Connected systems and workflow automation that run critical operations with minimal manual work.',
          href: '/services/ai-automation',
        },
        {
          index: '02',
          title: 'Autonomous customer operations',
          summary:
            'AI voice agents and messaging that handle enquiries, qualification, scheduling and escalation.',
          href: '/services',
        },
        {
          index: '03',
          title: 'Revenue operations architecture',
          summary:
            'CRM and lead automation across acquisition, routing, conversion and follow-up.',
          href: '/services/lead-generation',
        },
        {
          index: '04',
          title: 'Unified business intelligence',
          summary:
            'Fragmented operational data becomes one layer for visibility, reporting and automated action.',
          href: '/services',
        },
        {
          index: '05',
          title: 'Enterprise workflow orchestration',
          summary:
            'Business automation that coordinates complex processes across teams, software and AI.',
          href: '/services',
        },
        {
          index: '06',
          title: 'Systems integration and modernization',
          summary:
            'Systems integration that joins legacy and fragmented infrastructure — nothing gets replaced.',
          href: '/services',
        },
        {
          index: '07',
          title: 'Web development and digital presence',
          summary:
            'Business websites and landing pages built to capture enquiries, perform on mobile and rank in search.',
          href: '/services/website-development',
        },
      ],
    },
    shift: {
      eyebrow: 'The Shift',
      title: 'Scattered problems become one system.',
      lead:
        'The same friction shows up in every business. Connected together, each piece stops being a problem.',
      pairs: [
        { problem: 'Missed calls', automated: 'AI answers, 24/7' },
        { problem: 'Manual follow-up', automated: 'Follow-up sent automatically' },
        { problem: 'Copy / paste between tools', automated: 'CRM updated in place' },
        { problem: 'Leads going cold', automated: 'Lead qualified and routed' },
        { problem: 'Repetitive admin', automated: 'Task runs on its own' },
        { problem: 'Slow response times', automated: 'Instant, consistent replies' },
        { problem: 'Disconnected tools', automated: 'One connected system' },
      ],
      pairsRight: [
        { problem: 'Manual handoffs', automated: 'Work moves automatically' },
        { problem: 'Disconnected systems', automated: 'Systems share one source' },
        { problem: 'Repetitive work', automated: 'Routine runs itself' },
        { problem: 'Scattered operational data', automated: 'Data lands in one place' },
        { problem: 'Fragmented execution', automated: 'Execution runs end to end' },
      ],
    },
    servicesOverview: {
      eyebrow: 'What We Do',
      title: 'AI automation and business systems',
      subtitle:
        'From voice agents to CRM and workflow automation, each engagement is built around a real operational outcome.',
      services: [
        {
          icon: 'Bot',
          title: 'AI Automation & Custom Software',
          tagline: 'Workflow automation and internal tools',
          description:
            'We build AI assistants, CRM automation, workflow automation and custom internal tools that handle repetitive operational work.',
          href: '/services/ai-automation',
          features: ['Workflow automation', 'AI assistants', 'CRM automation', 'Custom internal tools'],
        },
        {
          icon: 'Globe',
          title: 'Website Design & Development',
          tagline: 'Modern, fast, conversion-focused sites',
          description:
            'We design and build fast, responsive business websites and landing pages that capture and route enquiries.',
          href: '/services/website-development',
          features: ['Business websites', 'Landing pages', 'Responsive design', 'Lead capture forms'],
        },
        {
          icon: 'Search',
          title: 'AI Lead Finder & Generation',
          tagline: 'Find and enrich qualified leads',
          description:
            'We research decision-makers, discover verified emails, enrich lead records and prepare automated outreach so your pipeline stays full.',
          href: '/services/lead-generation',
          features: ['Lead research', 'Decision-maker discovery', 'Email discovery', 'CRM delivery'],
        },
      ],
    },
    problems: {
      eyebrow: 'The Challenge',
      title: 'Where time and revenue leak out',
      subtitle:
        'Manual work, missed enquiries and lost leads add up. Here is what holds most teams back.',
      items: [
        { icon: 'PhoneMissed', title: 'Missed calls & no follow-up', description: 'Every unanswered call is a customer who goes elsewhere. Most teams have no system to catch them.' },
        { icon: 'CalendarX', title: 'Manual booking handling', description: 'Confirming, rescheduling and reminding people by hand eats hours of staff time every week.' },
        { icon: 'UserX', title: 'Lost leads & slow replies', description: 'Enquiries from the website and social channels go unanswered while the team is busy elsewhere.' },
        { icon: 'FileSpreadsheet', title: 'Scattered data', description: 'Contacts, records and notes live in different tools, making follow-up disorganised.' },
        { icon: 'Repeat', title: 'Repetitive admin tasks', description: 'The team repeats the same steps for intake, reminders and reporting instead of higher-value work.' },
        { icon: 'TrendingDown', title: 'No predictable lead flow', description: 'Without a system to find and capture leads, growth depends on word of mouth alone.' },
      ],
    },
    solutions: {
      eyebrow: 'The Solution',
      title: 'One connected operating layer',
      subtitle:
        'We combine AI automation, connected systems and lead generation into one system that runs the repetitive work.',
      items: [
        { icon: 'Bot', title: 'AI voice agents & chat', description: 'Answer enquiries and capture leads around the clock, on the phone and in chat.' },
        { icon: 'CalendarCheck', title: 'Scheduling automation', description: 'Automated booking, confirmations and reminders that reduce no-shows.' },
        { icon: 'MessageCircle', title: 'WhatsApp & SMS follow-up', description: 'Reach people where they already are with instant, automated follow-up messages.' },
        { icon: 'Database', title: 'CRM & data in one place', description: 'Every lead, record and conversation organised in a single connected system.' },
        { icon: 'Search', title: 'AI lead finder', description: 'Research and enrich potential leads so your pipeline fills with qualified opportunities.' },
        { icon: 'Gauge', title: 'Operational reporting', description: 'See how the business is performing with clear, real-time reporting.' },
      ],
    },
    workflow: {
      eyebrow: 'The Path',
      title: 'One enquiry, all the way through.',
      closer:
        'DAMASAVERO connects the whole process — not just one AI chatbot bolted onto the front.',
      steps: [
        { step: '01', title: 'A customer enquiry arrives', description: 'A call, message or form comes in through any channel.' },
        { step: '02', title: 'AI understands and qualifies it', description: 'It reads the request, asks for anything missing, and decides where it should go.' },
        { step: '03', title: 'The details enter the CRM', description: 'The contact and context are written into your CRM — nobody re-types them.' },
        { step: '04', title: 'The next action is scheduled', description: 'A callback, booking or task is created and placed on the calendar.' },
        { step: '05', title: 'Confirmation and follow-up go out', description: 'The customer gets a confirmation; reminders and follow-ups are queued automatically.' },
        { step: '06', title: 'Your team steps in only when needed', description: 'People handle the exceptions. Everything else has already run.' },
      ],
    },
    beforeAfter: {
      eyebrow: 'Operations, rewired',
      title: 'Work should move without being chased.',
      lead:
        'We connect the steps between people, tools and decisions so the business keeps moving without constant manual follow-up.',
      beforeLabel: 'Manual mode',
      afterLabel: 'System mode',
      coreLabel: 'Automation layer',
      pairs: [
        { before: 'Enquiry received', beforeNote: 'Waiting for action', after: 'Lead qualified and routed' },
        { before: 'Job updated', beforeNote: 'Team not informed', after: 'Everyone stays in sync' },
        { before: 'Follow-up due', beforeNote: 'Depends on memory', after: 'Follow-up sent automatically' },
      ],
    },
    benefits: {
      eyebrow: 'Why Teams Choose DAMASAVERO',
      title: 'Practical outcomes, not hype',
      subtitle: 'Results that save time and support steady growth.',
      items: [
        { icon: 'Clock', title: 'Save the team’s time', description: 'Automation handles repetitive tasks so people focus on higher-value work.' },
        { icon: 'TrendingUp', title: 'More enquiries converted', description: 'Faster replies and automated follow-up turn more enquiries into customers.' },
        { icon: 'ShieldCheck', title: 'Data stays organised', description: 'A connected CRM keeps every lead, record and message in one place.' },
        { icon: 'MessagesSquare', title: 'A better customer experience', description: 'Quick, consistent communication at every step.' },
        { icon: 'Search', title: 'Steady lead flow', description: 'AI lead research keeps the pipeline active beyond word of mouth.' },
        { icon: 'Sparkles', title: 'A modern online presence', description: 'A clean, fast website builds trust before the first conversation.' },
      ],
    },
    howItWorks: {
      eyebrow: 'Method',
      title: 'Engineering Automation, End to End.',
      subtitle: 'Four stages, from first conversation to a system that keeps improving.',
      steps: [
        { step: '01', title: 'Diagnose', description: 'Identify operational constraints.' },
        { step: '02', title: 'Architect', description: 'Engineer the automation framework.' },
        { step: '03', title: 'Deploy', description: 'Implement across your operations.' },
        { step: '04', title: 'Optimize', description: 'Continuously refine performance.' },
      ],
    },
    pricingPreview: {
      eyebrow: 'Pricing Preview',
      title: 'Affordable packages for growing clinics',
      subtitle: 'Transparent pricing designed for clinics starting with automation.',
      note: 'Final pricing depends on project requirements.',
      plans: [
        {
          name: 'Starter',
          price: '$299',
          period: 'From',
          description: 'Simple landing page or basic automation',
          features: ['One main workflow', 'Basic setup', 'Email support'],
          cta: 'Get Started',
          href: '/contact',
          popular: false,
        },
        {
          name: 'Growth',
          price: '$699',
          period: 'From',
          description: 'Multi-page website or advanced automation',
          features: ['Multiple integrations', 'Lead capture system', 'Basic reporting', 'Priority support'],
          cta: 'Get Started',
          href: '/contact',
          popular: true,
        },
        {
          name: 'Custom',
          price: '$1,299',
          period: 'From',
          description: 'Custom AI automation system',
          features: ['Custom software or dashboard', 'Multiple workflows', 'CRM integration', 'Advanced setup'],
          cta: 'Book a Consultation',
          href: '/contact',
          popular: false,
        },
      ],
    },
    founder: {
      eyebrow: 'Meet the Founder',
      title: 'Built by someone who loves practical automation',
      intro:
        'TELLO was founded by Osama Tello to help clinics save time and grow with automation systems that are simple, reliable, and genuinely useful.',
      name: 'Osama Tello',
      role: 'Founder and AI Automation Builder',
      message:
        'I started TELLO to help clinics focus on patients, not paperwork. My focus is on building practical automation systems that are simple to use, reliable, and genuinely save time. No over-engineered tools — just systems that improve real business results.',
      highlights: [
        'Focuses on practical automation over hype',
        'Builds systems for real clinic workflows',
        'Believes in simple, maintainable technology',
        'Designed TELLO to grow with each client',
      ],
    },
    faqPreview: {
      eyebrow: 'FAQ',
      title: 'Common questions, answered',
      subtitle:
        'What businesses ask before starting an AI automation project with DAMASAVERO.',
      items: [
        { q: 'What does an AI automation agency actually do?', a: 'An AI automation agency designs and builds the systems that run repetitive operational work: answering enquiries, qualifying leads, updating the CRM, scheduling, follow-up and reporting. DAMASAVERO builds those systems on top of the tools a business already uses, rather than replacing them.' },
        { q: 'What can DAMASAVERO automate?', a: 'Repetitive operational work: inbound calls and enquiries, lead qualification and CRM updates, follow-up, scheduling, approvals, reporting — and the integrations between them.' },
        { q: 'How much does an AI automation project cost?', a: 'There are no fixed packages. Cost depends on how many workflows and systems are involved, so it is scoped against your actual operation during a free consultation and quoted before any work starts. A single workflow is a much smaller engagement than a connected multi-system build.' },
        { q: 'How long does it take to build?', a: 'A single automation workflow typically takes 1–2 weeks. A connected system spanning several workflows and tools takes 3–6 weeks, depending on scope and how many systems need integrating.' },
        { q: 'Can DAMASAVERO work with our existing software?', a: 'Yes. DAMASAVERO sits between the tools you already use — CRM, inbox, calendar, messaging, support desk — reads what comes in, decides what to do, and writes the result back where your team looks. Nothing gets ripped out.' },
      ],
    },
    cta: {
      eyebrow: 'Ready When You Are',
      title: 'Transform Operations.\nEliminate Friction.\nScale Intelligently.',
      subtitle:
        'We find the bottlenecks, integration gaps and repetitive work limiting your business — then design the architecture that removes them.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Explore Services',
    },
  },
  about: companyEn,
  services: {
    hero: {
      eyebrow: 'Capabilities',
      title: 'Systems built around the requirement.',
      subtitle:
        'DAMASAVERO designs, engineers and integrates the operational systems a business actually needs. We start from the requirement rather than from a product, and deliver the architecture that meets it.',
    },
    assembly: {
      label: 'A system, in layers',
      caption:
        'Every system we build is assembled from layers like these. Move through the domains to see where each one sits.',
    },
    domains: {
      viewService: 'View service',
      eyebrow: 'Where our systems apply',
      title: 'Seven domains of one engineering capability.',
      lead:
        'These are the kinds of systems we architect. Each one is a stratum of a larger operational architecture, not a product on a shelf.',
      note:
        'These are domains, not a catalogue. Most engagements cross several of them, and the shape of the system is decided by your requirement rather than by a menu.',
      componentsLabel: 'Typical building blocks',
      items: [
        {
          index: '01',
          title: 'Intelligent Operations Infrastructure',
          href: '/services/ai-automation',
          summary:
            'The operational backbone: the services, data flows and business rules that keep critical work moving without someone pushing it along.',
          components: ['Workflow engines', 'Business rules', 'Service integrations', 'Internal tools', 'Monitoring'],
        },
        {
          index: '02',
          title: 'Autonomous Customer Operations',
          summary:
            'Everything between a first enquiry and a resolved customer, designed to run on its own and to know when a person should take over.',
          components: ['Voice and messaging agents', 'Qualification', 'Routing', 'Scheduling', 'Escalation paths'],
        },
        {
          index: '03',
          title: 'Revenue Operations Architecture',
          href: '/services/lead-generation',
          summary:
            'The path revenue actually travels, from capture and qualification through routing, follow-through and recovery, engineered as one connected system.',
          components: ['Lead capture', 'Enrichment', 'Assignment rules', 'Follow-up sequences', 'Pipeline reporting'],
        },
        {
          index: '04',
          title: 'Unified Business Intelligence',
          summary:
            'One reliable account of what is happening, assembled from systems that were never designed to agree with each other.',
          components: ['Data consolidation', 'Transformation', 'Reporting surfaces', 'Alerting', 'Decision rules'],
        },
        {
          index: '05',
          title: 'Enterprise Workflow Orchestration',
          summary:
            'Coordination across departments, software and AI: sequencing, hand-offs, approvals and exceptions held together in one architecture.',
          components: ['Multi-step processes', 'Approvals', 'Hand-offs', 'Exception handling', 'Audit trails'],
        },
        {
          index: '06',
          title: 'Systems Integration & Modernization',
          summary:
            'Connecting and extending what a business already runs, so it gains capability without a rebuild it cannot afford.',
          components: ['API integration', 'Legacy interfaces', 'Data migration', 'Incremental replacement', 'Documentation'],
        },
        {
          index: '07',
          title: 'Web Development & Digital Presence',
          href: '/services/website-development',
          summary:
            'The public surface of the operation: business websites and landing pages engineered for speed, search visibility and enquiry capture, wired directly into the systems behind them.',
          components: ['Business websites', 'Landing pages', 'Technical SEO', 'Enquiry capture', 'Bilingual EN/AR builds'],
        },
      ],
    },
    approach: {
      eyebrow: 'How the work runs',
      title: 'The requirement decides the system.',
      lead:
        'Every engagement starts with the operational problem and ends with something running in production. What we build follows from what the business needs it to do.',
    },
    detail: {
      includes: 'What this includes',
      process: 'How the work runs',
      processSteps: [
        { step: '01', title: 'Understand the requirement', description: 'We map how the work is done today: the decisions, the exceptions, the systems already in use and where the real cost sits.' },
        { step: '02', title: 'Architect the system', description: 'We design the whole thing before building it: what runs automatically, what a person owns, where information lives and how the parts talk to each other.' },
        { step: '03', title: 'Build and integrate', description: 'We build what is missing and connect what already works, so the business gains capability without replacing everything it depends on.' },
        { step: '04', title: 'Deploy and improve', description: 'The system goes live with documentation and a handover, then keeps being adjusted as the operation changes.' },
      ],
    },
    cta: {
      eyebrow: 'Start with the requirement',
      title: 'Tell us what the system has to do.',
      subtitle: 'Bring the operational problem. We will tell you what it would take to build the system around it.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Talk to us',
    },
  },
  industries: {
    hero: {
      eyebrow: 'Industries We Serve',
      title: 'Built for clinics, ready for more',
      subtitle:
        'TELLO starts with healthcare clinics and is designed to expand to other industries over time.',
    },
    overview: {
      eyebrow: 'Industries',
      title: 'One featured industry, more on the way',
      subtitle: 'Clinics are our focus today. New industries will follow the same modular approach.',
    },
    industries: [
      {
        slug: 'clinics',
        icon: 'Stethoscope',
        title: 'Clinics',
        description: 'Dental, medical, cosmetic, and healthcare clinics use TELLO to automate appointments, follow up with patients, and grow steadily.',
        href: '/contact',
        featured: true,
        comingSoon: false,
        solutions: ['Appointment booking automation', 'Missed-call follow-up', 'Patient lead capture', 'WhatsApp follow-up', 'AI receptionist', 'Reminder automation', 'Review request automation', 'CRM integration', 'Clinic website development'],
      },
      { slug: 'real-estate', icon: 'Building2', title: 'Real Estate', description: 'Lead routing, automated property follow-up, and CRM workflows for real estate businesses.', href: '/contact', featured: false, comingSoon: true },
      { slug: 'local-services', icon: 'Wrench', title: 'Local Services', description: 'Booking automation and lead capture for service-based local businesses.', href: '/contact', featured: false, comingSoon: true },
      { slug: 'recruitment', icon: 'Users', title: 'Recruitment', description: 'Candidate sourcing automation, outreach, and pipeline management for agencies.', href: '/contact', featured: false, comingSoon: true },
      { slug: 'beauty-wellness', icon: 'Sparkles', title: 'Beauty & Wellness', description: 'Appointment automation and review generation for salons, spas, and wellness studios.', href: '/contact', featured: false, comingSoon: true },
      { slug: 'professional-services', icon: 'Briefcase', title: 'Professional Services', description: 'Client onboarding automation and internal dashboards for consulting and law firms.', href: '/contact', featured: false, comingSoon: true },
    ],
    cta: {
      eyebrow: 'Your Industry Next?',
      title: 'Don’t see your industry? Let’s talk',
      subtitle: 'TELLO is built to expand. If you need automation, we can design a system for your field.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Contact Us',
    },
  },
  caseStudies: {
    hero: {
      eyebrow: 'Case Studies',
      title: 'Engagement examples and automation playbooks',
      subtitle:
        'A look at the systems we build for clinics. Client names are withheld under NDA; workflows reflect real engagements and repeatable playbooks.',
    },
    disclaimer: {
      label: 'Client confidentiality',
      text: 'Client names are withheld under non-disclosure agreements. The workflows and outcomes below reflect real engagements and the repeatable playbooks we apply for new clients.',
    },
    overviewLabel: 'Project overview',
    workflowLabel: 'Automation workflow',
    outcomesLabel: 'Example outcomes',
    demoTag: 'Automation Engagement',
    conceptTag: 'Automation Playbook',
    items: [
      {
        icon: 'Bot',
        title: 'AI Clinic Receptionist',
        category: 'Clinic Automation',
        tag: 'Automation Engagement',
        description: 'A 24/7 AI receptionist that answers patient questions, captures leads, and books appointments when staff are busy.',
        tags: ['AI Chatbot', 'Lead Capture', 'Appointment Booking'],
        overview: 'An AI receptionist deployed on a clinic website and social channels that answers inbound patient questions, qualifies the lead, and offers an available appointment slot — all without staff involvement.',
        workflow: [
          { step: '01', title: 'Patient asks a question', description: 'A visitor opens the website chat and asks about services or availability.' },
          { step: '02', title: 'AI responds & qualifies', description: 'The assistant answers and captures the patient’s name, contact, and reason.' },
          { step: '03', title: 'Booking offered', description: 'The patient is shown available slots and books directly in the chat.' },
          { step: '04', title: 'CRM sync', description: 'The new appointment is saved to the clinic CRM automatically.' },
        ],
        outcomes: ['Faster replies to patient inquiries', 'More inquiries converted to booked visits', 'Less repetitive work for front-desk staff'],
      },
      {
        icon: 'CalendarClock',
        title: 'Automated Appointment Reminder System',
        category: 'Clinic Automation',
        tag: 'Automation Playbook',
        description: 'Automated reminders and confirmations that reduce no-shows and save staff time.',
        tags: ['Reminders', 'WhatsApp', 'SMS'],
        overview: 'A reminder automation system that sends patients a WhatsApp and email reminder before their appointment and asks them to confirm, reschedule, or cancel — reducing empty slots.',
        workflow: [
          { step: '01', title: 'Appointment created', description: 'A new appointment triggers the reminder workflow in the CRM.' },
          { step: '02', title: 'Reminder sent', description: 'The patient receives a WhatsApp and email reminder 24 hours before.' },
          { step: '03', title: 'Confirmation captured', description: 'The patient confirms, reschedules, or cancels with one tap.' },
          { step: '04', title: 'Slot reused', description: 'Cancelled slots are released back to availability automatically.' },
        ],
        outcomes: ['Fewer missed appointments', 'Less manual calling by staff', 'Better use of available time slots'],
      },
      {
        icon: 'Search',
        title: 'Clinic Lead Generation Workflow',
        category: 'Lead Generation',
        tag: 'Automation Playbook',
        description: 'An AI lead finder that researches and enriches potential patients and partners for outreach.',
        tags: ['Lead Research', 'Enrichment', 'Outreach'],
        overview: 'A lead generation system where AI researches potential referral partners and patients, enriches the records with contact details, and prepares them for outreach and CRM delivery.',
        workflow: [
          { step: '01', title: 'Target defined', description: 'The clinic defines the type of patients or partners it wants to reach.' },
          { step: '02', title: 'AI research', description: 'The system researches and finds matching records and decision-makers.' },
          { step: '03', title: 'Enrichment', description: 'Contact details are verified and added to each lead record.' },
          { step: '04', title: 'CRM delivery', description: 'Enriched leads are delivered to the CRM ready for outreach.' },
        ],
        outcomes: ['A steady pipeline of qualified leads', 'Less manual research time', 'Outreach-ready lead records'],
      },
      {
        icon: 'Globe',
        title: 'Modern Dental Clinic Website',
        category: 'Web Development',
        tag: 'Automation Engagement',
        description: 'A fast, responsive clinic website with lead capture forms and SEO foundations.',
        tags: ['Website', 'Responsive', 'SEO'],
        overview: 'A modern clinic website with a clean design, fast load times, lead capture forms, service pages, and SEO foundations built in from the start.',
        workflow: [
          { step: '01', title: 'Design & structure', description: 'A clear site structure and design built around patient needs.' },
          { step: '02', title: 'Build & optimize', description: 'A fast, responsive site with accessible forms and SEO basics.' },
          { step: '03', title: 'Lead capture', description: 'Contact and booking forms connected to the CRM.' },
          { step: '04', title: 'Launch', description: 'The site goes live with analytics and ongoing improvements ready.' },
        ],
        outcomes: ['A professional online presence', 'More inquiries from website visitors', 'A foundation that grows with the clinic'],
      },
      {
        icon: 'Database',
        title: 'CRM & Patient Follow-up System',
        category: 'Clinic Automation',
        tag: 'Automation Playbook',
        description: 'A connected CRM that organizes patients and automates follow-up after visits.',
        tags: ['CRM', 'Follow-up', 'Reviews'],
        overview: 'A CRM and follow-up system that keeps every patient record in one place and automatically sends post-visit follow-ups and review requests.',
        workflow: [
          { step: '01', title: 'Patient record created', description: 'Every new patient is saved to a single connected CRM.' },
          { step: '02', title: 'Visit logged', description: 'The completed visit is recorded against the patient profile.' },
          { step: '03', title: 'Follow-up sent', description: 'An automated follow-up message checks in after the visit.' },
          { step: '04', title: 'Review request', description: 'Happy patients are asked to leave a review automatically.' },
        ],
        outcomes: ['Organized patient records', 'Consistent post-visit follow-up', 'More online reviews from happy patients'],
      },
    ],
    cta: {
      eyebrow: 'Like What You See?',
      title: 'Let’s build your clinic’s automation',
      subtitle: 'Book a free consultation and tell us which of these systems you need first.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Explore Services',
    },
  },
  pricing: {
    hero: {
      eyebrow: 'Pricing',
      title: 'Simple, affordable packages',
      subtitle:
        'Transparent pricing designed for clinics and small businesses starting with automation. No subscriptions required.',
    },
    note: 'Final pricing depends on project requirements.',
    featuresTitle: 'What’s included',
    faqs: [
      { q: 'Do you charge monthly subscriptions?', a: 'No. Our packages are one-time project fees. Ongoing support is available separately if you need it later.' },
      { q: 'Are the listed prices fixed?', a: 'The prices are starting points. Final pricing depends on your project scope, the number of workflows, and the integrations required.' },
      { q: 'Can I start with Starter and upgrade later?', a: 'Yes. TELLO is modular by design — you can start small and add services or workflows as your clinic grows.' },
      { q: 'What payment methods do you accept?', a: 'We accept bank transfer and major cards. Payment terms are confirmed during the consultation and agreed in the project proposal.' },
      { q: 'Is there a free consultation?', a: 'Yes. Every project starts with a free 20-minute consultation to understand your needs before any proposal.' },
    ],
    cta: {
      eyebrow: 'Not Sure Which Package?',
      title: 'Book a free consultation and get a tailored recommendation',
      subtitle: 'We’ll help you choose the right starting point based on your clinic’s goals.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Contact Us',
    },
  },
  contact: {
    hero: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your clinic',
      subtitle:
        'Tell us about your goals and we’ll get back to you with honest advice on where automation can help most.',
    },
    info: {
      title: 'Get in touch',
      subtitle: 'We usually reply within one business day.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      hoursLabel: 'Hours',
      emailValue: 'Founder@damasavero.com',
      phoneValue: '+971 50 160 7600',
      locationValue: 'Dubai, United Arab Emirates — working with clients worldwide',
      hoursValue: 'Sun–Thu, 9:00–18:00 (GST)',
    },
    form: {
      title: 'Send us a message',
      subtitle: 'Fill in the form and we’ll get back to you shortly.',
      fullName: 'Full name',
      fullNamePlaceholder: 'Your full name',
      email: 'Business email',
      emailPlaceholder: 'you@clinic.com',
      phone: 'Phone number',
      phonePlaceholder: '+971 50 000 0000',
      company: 'Company or clinic name',
      companyPlaceholder: 'Smile Dental Clinic',
      serviceInterest: 'Requirement area',
      servicePlaceholder: 'Select the closest area',
      budget: 'Estimated budget',
      budgetPlaceholder: 'Select a budget range',
      message: 'Message',
      messagePlaceholder: 'Tell us about your goals and what you’d like to automate...',
      consent: 'I agree to be contacted about my inquiry and accept the privacy policy.',
      submit: 'Send Message',
      sending: 'Sending...',
      successTitle: 'Message sent successfully',
      successMessage: 'Thank you for reaching out. We’ll get back to you within one business day.',
      sendAnother: 'Send another message',
      submitError: 'We could not send your message. Please try again, or reach us directly by phone or email.',
      required: 'Required',
      errors: {
        fullName: 'Please enter your full name.',
        email: 'Please enter your business email.',
        emailInvalid: 'Please enter a valid email address.',
        phone: 'Please enter your phone number.',
        service: 'Please select a requirement area.',
        budget: 'Please select a budget range.',
        message: 'Please tell us a bit about your goals.',
        consent: 'Please accept the privacy policy to continue.',
      },
      serviceOptions: ['Operations & Workflow Systems', 'Customer Operations', 'Revenue & Sales Systems', 'Business Intelligence & Data', 'Integrations & Modernization', 'Custom Requirement / Not Sure Yet'],
      budgetOptions: ['Under $300', '$300–$700', '$700–$1,500', 'Over $1,500', 'Not sure'],
    },
  },
  consult: {
    hero: {
      eyebrow: 'Book a Consultation',
      title: 'Free 20-minute consultation',
      subtitle:
        'A short, no-pressure call to understand your clinic and recommend where automation can help most.',
      freeLabel: 'Free 20-minute consultation',
    },
    benefits: {
      eyebrow: 'Why Book',
      title: 'What you get from this call',
      subtitle: 'A clear, honest conversation — no sales pitch.',
      items: [
        { icon: 'Sparkles', title: 'Honest advice', description: 'We tell you what to automate first and what can wait.' },
        { icon: 'ClipboardList', title: 'A tailored recommendation', description: 'You get a suggested starting point based on your clinic’s needs.' },
        { icon: 'Map', title: 'A simple roadmap', description: 'A clear path from where you are to a working automation system.' },
        { icon: 'ShieldCheck', title: 'No obligation', description: 'The call is free, and there is no pressure to buy anything.' },
      ],
    },
    discuss: {
      eyebrow: 'What We’ll Discuss',
      title: 'On the call we will cover',
      subtitle: 'A focused conversation to understand your clinic quickly.',
      items: [
        'Your clinic’s current workflow and biggest time sinks',
        'Where leads and appointments are being lost today',
        'Which tools you already use and what can be connected',
        'A realistic first automation to start with',
        'An estimate of scope and pricing for your project',
      ],
    },
    cta: {
      eyebrow: 'Prefer to Write First?',
      title: 'No time for a call right now?',
      subtitle: 'Send us a detailed message and we’ll reply within one business day.',
      primaryCta: 'Go to Contact Form',
      secondaryCta: 'Explore Services',
    },
  },
  featuredLabel: 'Featured',
  legal: {
    privacy: {
      eyebrow: 'Privacy',
      title: 'Privacy Policy',
      subtitle: 'How DAMASAVERO collects, uses, and protects your information.',
      intro: 'This policy describes what information we collect, how we use it, and the choices you have. It applies to the DAMASAVERO website and to the systems we build for clients.',
      sections: [
        { heading: 'Information we collect', body: 'We collect information you provide directly — such as your name, email, phone number, and message — when you use our contact form or book a consultation. We also collect limited technical data such as browser type and pages visited, through standard analytics.' },
        { heading: 'How we use information', body: 'We use your information to respond to inquiries, schedule consultations, prepare proposals, and improve our services. We do not sell your personal information to third parties.' },
        { heading: 'Data retention', body: 'We retain inquiry and consultation data only as long as needed to respond and deliver services, unless a longer period is required by law.' },
        { heading: 'Your rights', body: 'You may request access to, correction of, or deletion of your personal information by emailing Founder@damasavero.com. We respond to verified requests within 30 days.' },
        { heading: 'Security', body: 'We apply reasonable technical and organizational measures to protect your information. No method of transmission or storage is fully secure, but we work to protect your data with industry-standard practices.' },
      ],
      updatedLabel: 'Last updated',
      updated: 'July 2025',
    },
    terms: {
      eyebrow: 'Terms',
      title: 'Terms of Service',
      subtitle: 'The terms that govern use of the DAMASAVERO website and services.',
      intro: 'By accessing the DAMASAVERO website or engaging our services, you agree to the terms below. These terms apply to website visitors and to clients receiving proposals or deliverables.',
      sections: [
        { heading: 'Services', body: 'DAMASAVERO provides AI automation, custom software, website development, and lead generation services. The scope, timeline, and pricing of each engagement are defined in a separate project proposal agreed before work begins.' },
        { heading: 'Project proposals', body: 'Each engagement is governed by a written proposal describing scope, deliverables, timeline, and fees. A proposal is binding only once signed by both parties.' },
        { heading: 'Client responsibilities', body: 'Clients agree to provide timely access to systems, information, and contacts needed to deliver the agreed scope, and to respond to review and approval requests within reasonable timeframes.' },
        { heading: 'Intellectual property', body: 'Upon full payment, ownership of custom deliverables transfers to the client, excluding third-party tools, open-source components, and DAMASAVERO’s pre-existing frameworks, which remain licensed for use.' },
        { heading: 'Limitation of liability', body: 'DAMASAVERO’s liability is limited to the fees paid for the specific engagement giving rise to the claim. We are not liable for indirect or consequential damages.' },
      ],
      updatedLabel: 'Last updated',
      updated: 'July 2025',
    },
    cookie: {
      eyebrow: 'Cookies',
      title: 'Cookie Policy',
      subtitle: 'How DAMASAVERO uses cookies and similar technologies.',
      intro: 'This policy explains how DAMASAVERO uses cookies and similar technologies on this website, and how you can control them.',
      sections: [
        { heading: 'What cookies are', body: 'Cookies are small text files stored on your device when you visit a website. They help the site remember your actions and preferences over time.' },
        { heading: 'Cookies we use', body: 'We use essential cookies for site functionality, and analytics cookies to understand how visitors use the site so we can improve it. We do not use cookies for cross-site advertising.' },
        { heading: 'Managing cookies', body: 'You can control or delete cookies through your browser settings. Disabling essential cookies may affect site functionality such as language preference and form submissions.' },
        { heading: 'Third-party services', body: 'Some features may use third-party services that set their own cookies. We select providers with responsible privacy practices and review them periodically.' },
      ],
      updatedLabel: 'Last updated',
      updated: 'July 2025',
    },
  },
  components: {
    breadcrumbsHome: 'Home',
    popularBadge: 'Most Popular',
    comingSoon: 'Coming soon',
    ctaSection: {
      title: 'Let’s automate your clinic together',
      subtitle: 'Book a free 20-minute consultation and discover where automation can save your team time.',
      primaryCta: 'Book a Free Consultation',
      secondaryCta: 'Explore Services',
    },
    mobileStickyCta: 'Book a Free Consultation',
  },
  schema: {
    organizationName: 'DAMASAVERO',
    organizationDesc: 'DAMASAVERO is an AI automation and business systems company. It designs and builds AI voice agents, CRM and lead automation, messaging and scheduling automation, custom internal tools, and integrations for businesses across industries.',
    founderName: 'Osama Tello',
    founderJobTitle: 'Founder',
  },
};

export default en;
