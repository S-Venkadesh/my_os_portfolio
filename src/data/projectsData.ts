// Mission log / case-study content.
// Results and metrics come from public/VENKADESH-FE-RESUME.pdf. Only add numbers you can defend in an interview.

export interface Project {
  id: string;
  mission: string;
  title: string;
  codename: string;
  role: string;
  org: string;
  focus: string[];
  tech: string[];
  summary: string;
  problem: string;
  approach: string[];
  result: string;
  metrics: { label: string; value: string }[];
  category: 'WIDGET' | 'ENGINE' | 'PERFORMANCE' | 'ACCESSIBILITY' | 'DESIGN_SYSTEM' | 'PERSONAL';
  hasInteractiveDemo?: boolean;
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: 'proj-01',
    mission: 'MISSION_01',
    title: 'Pre-Chat Form Auto-fill',
    codename: 'PROJECT_CIPHER_VAULT',
    role: 'Senior Frontend Developer',
    org: 'Freshworks',
    focus: ['JWT PREFILL', 'FORM VALIDATION', 'ONBOARDING'],
    tech: ['React', 'TypeScript', 'JWT', 'REST APIs'],
    category: 'WIDGET',
    summary: 'Designed and implemented pre-chat form auto-fill using the JWT authentication payload, so known customers can start a chat without retyping their details.',
    problem: 'Customers had to type in details the business already knew before they could start a chat.',
    approach: [
      'Read customer details from the JWT authentication payload and prefilled the matching form fields.',
      'Kept control over which prefilled fields stay editable.',
      'Handled edge cases for anonymous visitors and missing or partial payload data.'
    ],
    result: 'Improved onboarding efficiency by ~30% and reduced manual user input.',
    metrics: [
      { label: 'ONBOARDING EFFICIENCY', value: '~30%' }
    ]
  },
  {
    id: 'proj-02',
    mission: 'MISSION_02',
    title: 'Proactive Webchat Campaigns',
    codename: 'PROJECT_AEGIS',
    role: 'Senior Frontend Developer',
    org: 'Freshworks',
    focus: ['PLATFORM MIGRATION', 'END-TO-END OWNERSHIP', 'PRODUCTION ROLLOUT'],
    tech: ['React', 'TypeScript', 'JavaScript', 'REST APIs'],
    category: 'WIDGET',
    summary: 'Led the end-to-end development and rollout of Proactive Webchat Campaigns as part of a large-scale migration from a legacy platform to Freshdesk.',
    problem: 'Proactive campaigns lived on a legacy platform and had to move to Freshdesk as part of a large-scale migration, without disrupting customers.',
    approach: [
      'Owned the technical implementation of campaigns in the new platform.',
      'Integrated campaigns with the chat widget and backend APIs.',
      'Drove production delivery and rollout.'
    ],
    result: 'Delivered Proactive Webchat Campaigns end to end as part of the Freshdesk migration.',
    metrics: [
      { label: 'OWNERSHIP', value: 'END-TO-END' }
    ]
  },
  {
    id: 'proj-03',
    mission: 'MISSION_03',
    title: 'Chatbot File Attachments & Response Time Previews',
    codename: 'PROJECT_PULSE_NET',
    role: 'Senior Frontend Developer',
    org: 'Freshworks',
    focus: ['SECURE UPLOADS', 'HISTORICAL CHAT DATA', 'SLA TRANSPARENCY'],
    tech: ['React', 'TypeScript', 'JavaScript', 'REST APIs'],
    category: 'WIDGET',
    summary: 'Built chatbot file attachments for document-driven conversations, and an automated agent response time system that previews expected wait times to customers.',
    problem: 'Chatbot conversations could not handle documents, and customers had no idea how long they would wait for an agent.',
    approach: [
      'Developed secure file uploads inside chatbot conversations.',
      'Calculated agent response times automatically from historical chat data.',
      'Showed real-time response time previews to customers in the widget.'
    ],
    result: 'Enabled document-driven chatbot workflows and made SLA expectations visible to customers.',
    metrics: []
  },
  {
    id: 'proj-04',
    mission: 'MISSION_04',
    title: 'Accessibility Certification',
    codename: 'PROJECT_SENTINEL',
    role: 'Senior Frontend Developer',
    org: 'Freshworks',
    focus: ['WCAG', 'AI-ASSISTED DELIVERY', 'CUSTOMER ONBOARDING'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'ARIA', 'WCAG', 'AI-assisted Development'],
    category: 'ACCESSIBILITY',
    summary: 'Delivered comprehensive accessibility support within one month using AI-assisted development, achieving WCAG/WPAT certification.',
    problem: 'Customers could not be onboarded until the product met accessibility certification requirements.',
    approach: [
      'Audited the product against WCAG requirements.',
      'Used AI-assisted development to deliver fixes across the product quickly.',
      'Added keyboard navigation, screen-reader support and focus management.'
    ],
    result: 'Achieved WCAG/WPAT certification within one month and enabled customer onboarding.',
    metrics: [
      { label: 'CERTIFICATION', value: 'WCAG/WPAT' },
      { label: 'DELIVERED IN', value: '1 MONTH' }
    ]
  },
  {
    id: 'proj-05',
    mission: 'MISSION_05',
    title: 'Page Builder Grid Layout Engine',
    codename: 'PROJECT_FRAMEWORK_X',
    role: 'Senior Software Engineer, Frontend',
    org: 'Kissflow',
    focus: ['DRAG & DROP', 'COLLISION DETECTION', 'WIDGET TREE'],
    tech: ['React', 'TypeScript', 'State Management', 'Grid Engine', 'CSS Grid'],
    category: 'ENGINE',
    hasInteractiveDemo: true,
    summary: 'Led development of the grid layout page builder, with custom drag-and-drop collision detection, a widget tree view, copy-paste, conditional visibility and page-level variables.',
    problem: 'Building pages in the low-code platform was slow and needed JavaScript, which kept non-IT users from building applications themselves.',
    approach: [
      'Built the grid layout system from scratch with custom drag-and-drop collision detection for moving and resizing widgets.',
      'Engineered a drag-and-drop widget tree view with context menu support (copy, paste, delete).',
      'Implemented copy-paste in the page builder area within a single day.',
      'Added no-code conditional visibility to replace JS logic for showing and hiding widgets.',
      'Added local page-level variables with multiple data types for scoped logic across events and components.'
    ],
    result: 'Reduced layout configuration time by 50%, design time by 30%, layout creation time by 70% and JS usage by 40%.',
    metrics: [
      { label: 'LAYOUT CONFIG TIME', value: '-50%' },
      { label: 'DESIGN TIME', value: '-30%' },
      { label: 'LAYOUT CREATION', value: '-70%' },
      { label: 'JS USAGE', value: '-40%' }
    ]
  },
  {
    id: 'proj-06',
    mission: 'MISSION_06',
    title: 'React Query Architecture Refactor',
    codename: 'PROJECT_FLUX_CORE',
    role: 'Senior Software Engineer, Frontend',
    org: 'Kissflow',
    focus: ['DATA FETCHING', 'CACHING', 'CORE ARCHITECTURE'],
    tech: ['React', 'TypeScript', 'React Query (TanStack)', 'REST APIs'],
    category: 'PERFORMANCE',
    summary: 'Refactored core application architecture onto React Query (TanStack) for data fetching and caching.',
    problem: 'Core data flows were slowing the app down.',
    approach: [
      'Moved server-state handling onto React Query (TanStack).',
      'Took end-to-end ownership of the page module, including the data model.',
      'Shared the approach with the team through technical presentations on TanStack Query.'
    ],
    result: 'Improved app speed and data performance by 50%.',
    metrics: [
      { label: 'DATA PERFORMANCE', value: '+50%' }
    ]
  },
  {
    id: 'proj-07',
    mission: 'MISSION_07',
    title: 'Design System & Chart Component',
    codename: 'PROJECT_FOUNDRY_UI',
    role: 'Senior Software Engineer, Frontend',
    org: 'Kissflow',
    focus: ['DESIGN SYSTEM', 'STORYBOOK', 'APACHE ECHARTS'],
    tech: ['React', 'Storybook', 'Apache ECharts', 'Component Architecture'],
    category: 'DESIGN_SYSTEM',
    summary: 'Built and maintained a scalable design system in Storybook, and an extendable chart component with Apache ECharts for reporting features.',
    problem: 'Teams were rebuilding the same UI with inconsistent results, and charts looked and behaved differently across reporting features.',
    approach: [
      'Built reusable components documented in Storybook for use across products.',
      'Developed an extendable chart component with Apache ECharts.',
      'Standardized components used across multiple Kissflow products.'
    ],
    result: 'Increased UI consistency by 60% and cut dev time across teams.',
    metrics: [
      { label: 'UI CONSISTENCY', value: '+60%' }
    ]
  },
  {
    id: 'proj-08',
    mission: 'MISSION_08',
    title: 'Right-to-Left (RTL) Language Support',
    codename: 'PROJECT_MIRROR',
    role: 'Senior Software Engineer, Frontend',
    org: 'Kissflow',
    focus: ['RTL LAYOUTS', 'INTERNATIONALIZATION', 'PRODUCT-WIDE'],
    tech: ['React', 'CSS', 'Internationalization'],
    category: 'ACCESSIBILITY',
    summary: 'Implemented right-to-left language support across the entire product.',
    problem: 'The product could not serve users of right-to-left languages.',
    approach: [
      'Added RTL layout support across the entire product.'
    ],
    result: 'Enabled 2 new languages, expanding the potential user base by an estimated 1000+ users.',
    metrics: [
      { label: 'NEW LANGUAGES', value: '2' },
      { label: 'POTENTIAL USERS', value: '1000+' }
    ]
  },
  {
    id: 'proj-09',
    mission: 'MISSION_09',
    title: 'Roomie Ledger',
    codename: 'PROJECT_ROOMIE_LEDGER',
    role: 'Frontend Developer',
    org: 'Personal Project',
    focus: ['ROOMMATE EXPENSES', 'SHARED GROUPS', 'LEDGER'],
    tech: ['Shared expense tracking', 'Group ledger', 'Responsive web app'],
    category: 'PERSONAL',
    liveUrl: 'https://roomie-ledger-wine.vercel.app/groups',
    summary: 'A shared ledger experience for roommates to organize group expenses and keep track of household spending.',
    problem: 'Roommates need a common place to record shared expenses and review them as a group.',
    approach: [
      'Organize shared ledger activity around roommate groups.',
      'Provide a deployed web experience for reviewing group expenses.'
    ],
    result: 'A group-based ledger for keeping shared roommate expenses together.',
    metrics: []
  },
  {
    id: 'proj-10',
    mission: 'MISSION_10',
    title: 'Responsive Rich Text Todo',
    codename: 'PROJECT_RICH_TEXT_TODO',
    role: 'Frontend Developer',
    org: 'Personal Project',
    focus: ['RICH TEXT EDITING', 'TODO MANAGEMENT', 'RESPONSIVE UI'],
    tech: ['Rich text editor', 'Task management', 'Responsive web app'],
    category: 'PERSONAL',
    liveUrl: 'https://atlys-feed-application.vercel.app/',
    summary: 'A responsive todo and feed experience with a rich-text composer for creating and sharing formatted content.',
    problem: 'Task and feed interfaces need to make composing, organizing and reading content work across screen sizes.',
    approach: [
      'Provide a rich-text composer for creating formatted content.',
      'Present posts in a feed alongside a todo-oriented workflow.',
      'Adapt the experience for responsive layouts.'
    ],
    result: 'A deployed responsive rich-text todo and feed experience.',
    metrics: []
  }
];
