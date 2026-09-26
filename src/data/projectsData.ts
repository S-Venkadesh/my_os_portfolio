// Mission log / case-study content.
// Every figure marked [METRIC] is a placeholder: replace it with a number you can defend in an interview, or delete the line.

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
  category: 'WIDGET' | 'ENGINE' | 'REAL-TIME' | 'ACCESSIBILITY' | 'SECURITY' | 'DESIGN_SYSTEM';
  hasInteractiveDemo?: boolean;
}

export const projectsData: Project[] = [
  {
    id: 'proj-01',
    mission: 'MISSION_01',
    title: 'Proactive Webchat Campaigns',
    codename: 'PROJECT_AEGIS',
    role: 'Frontend Engineer',
    org: 'Freshworks',
    focus: ['CAMPAIGN MIGRATION', 'TRIGGER ENGINE', 'JWT PREFILL'],
    tech: ['React', 'TypeScript', 'JavaScript', 'JWT', 'REST APIs', 'Framer Motion'],
    category: 'WIDGET',
    summary: 'Migrated and rebuilt Proactive Webchat Campaigns: campaign migration, widget integration, dynamic pre-chat forms, JWT prefill, API integrations and edge-case handling.',
    problem: 'Proactive campaigns ran on a legacy engine that had to be moved into the new widget without disrupting live customer campaigns.',
    approach: [
      'Built a campaign migration path that kept existing campaigns running across tenants.',
      'Built a trigger engine that shows contextual proactive popups based on visitor behavior and URL paths.',
      'Integrated JWT prefill so known visitors are identified without being asked again.',
      'Added fallback handling and offline queues for campaign delivery.'
    ],
    result: '[METRIC] conversion change after migration.',
    metrics: [
      { label: 'CONVERSION', value: '[METRIC]' },
      { label: 'DELIVERY', value: '[METRIC]' }
    ]
  },
  {
    id: 'proj-02',
    mission: 'MISSION_02',
    title: 'Page Builder Grid Layout Engine',
    codename: 'PROJECT_FRAMEWORK_X',
    role: 'Senior Frontend Engineer',
    org: 'Kissflow',
    focus: ['DRAG & DROP', 'COLLISION DETECTION', 'WIDGET TREE'],
    tech: ['React', 'TypeScript', 'State Management', 'Grid Engine', 'CSS Grid'],
    category: 'ENGINE',
    hasInteractiveDemo: true,
    summary: 'Built a custom drag-and-drop grid for the low-code page builder with collision detection, resizing, widget movement and widget tree updates.',
    problem: 'The low-code page builder needed a responsive 12-column layout where users could drag, drop, resize and nest widgets without layouts breaking.',
    approach: [
      'Built a 2D grid positioning engine with collision detection for moving and resizing widgets.',
      'Kept the widget tree in sync with layout changes, including nested drag and drop.',
      'Added responsive breakpoints so the canvas previews the layout at different widths.',
      'Serialized layouts to JSON specs for saving and server hydration.'
    ],
    result: 'Recognized with the Rockstar Performer Award for the Page Builder work.',
    metrics: [
      { label: 'RENDER', value: '[METRIC]' },
      { label: 'NODE CAPACITY', value: '[METRIC]' }
    ]
  },
  {
    id: 'proj-03',
    mission: 'MISSION_03',
    title: 'Real-Time Widget Experience',
    codename: 'PROJECT_PULSE_NET',
    role: 'Frontend Engineer',
    org: 'Freshworks',
    focus: ['WEBSOCKET LIFECYCLE', 'RECONNECTION', 'OFFLINE STATES'],
    tech: ['WebSocket', 'JavaScript', 'React', 'TypeScript', 'REST APIs'],
    category: 'REAL-TIME',
    summary: 'Worked on real-time chat communication: connection lifecycle, reconnection with backoff, online/offline states and API fallback behavior.',
    problem: 'Chat connections drop on unstable networks and restrictive firewalls, and customers still expect messages to arrive in order and on time.',
    approach: [
      'Worked on heartbeat and auto-reconnect handling with exponential backoff.',
      'Rendered outgoing messages optimistically while waiting for server acknowledgement.',
      'Handled online/offline transitions so the UI reflects the real connection state.',
      'Fell back to API polling when WebSocket connections are blocked.'
    ],
    result: '[METRIC] improvement in reconnection or message reliability.',
    metrics: [
      { label: 'RECOVERY', value: '[METRIC]' },
      { label: 'RELIABILITY', value: '[METRIC]' }
    ]
  },
  {
    id: 'proj-04',
    mission: 'MISSION_04',
    title: 'Accessibility Across Products',
    codename: 'PROJECT_SENTINEL',
    role: 'Frontend Engineer',
    org: 'Kissflow / Freshworks',
    focus: ['KEYBOARD NAVIGATION', 'SCREEN READERS', 'ARIA'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'ARIA', 'WCAG 2.1 AA', 'Screen Readers'],
    category: 'ACCESSIBILITY',
    summary: 'Improved accessibility across enterprise frontends: keyboard navigation, screen-reader support, ARIA focus management and accessible form controls.',
    problem: 'Enterprise customers need products that work with keyboards and assistive technology, and the existing widgets were not built for it.',
    approach: [
      'Added focus management and focus traps for layered modals and flyouts.',
      'Rewrote non-semantic widgets with proper ARIA roles and live-region updates.',
      'Tested with screen readers to find and fix real usage problems.'
    ],
    result: 'Keyboard and screen-reader support on primary customer-facing surfaces, targeting WCAG 2.1 AA.',
    metrics: [
      { label: 'STANDARD', value: 'WCAG 2.1 AA' },
      { label: 'COVERAGE', value: '[METRIC]' }
    ]
  },
  {
    id: 'proj-05',
    mission: 'MISSION_05',
    title: 'Pre-Chat Form System',
    codename: 'PROJECT_CIPHER_VAULT',
    role: 'Frontend Engineer',
    org: 'Freshworks',
    focus: ['JWT PREFILL', 'FORM VALIDATION', 'ACCESSIBILITY'],
    tech: ['React', 'TypeScript', 'JWT', 'REST APIs'],
    category: 'SECURITY',
    summary: 'Owned pre-chat form behavior: JWT-based prefill, widget lifecycle transitions, session continuity and edge cases for anonymous visitors.',
    problem: 'Customers had to type in details the business already knew before they could start a chat.',
    approach: [
      'Prefilled fields from JWT payload data, with controls for which fields stay editable.',
      'Handled token refresh and authenticated transitions without visible flicker.',
      'Fixed race conditions between widget script loading and customer authentication tokens.',
      'Kept sessions consistent across reloads and page transitions.'
    ],
    result: '[METRIC] reduction in manual customer input.',
    metrics: [
      { label: 'MANUAL INPUT', value: '[METRIC]' },
      { label: 'DROPOFF', value: '[METRIC]' }
    ]
  },
  {
    id: 'proj-06',
    mission: 'MISSION_06',
    title: 'Reusable Component System',
    codename: 'PROJECT_FOUNDRY_UI',
    role: 'Frontend Engineer',
    org: 'Kissflow',
    focus: ['DESIGN SYSTEM', 'COMPONENT API', 'DOCUMENTATION'],
    tech: ['React', 'Design Systems', 'Component Architecture', 'Storybook'],
    category: 'DESIGN_SYSTEM',
    summary: 'Built and maintained a shared component library used across multiple products, with consistent APIs, tokenized styling and accessibility built in.',
    problem: 'Product teams were rebuilding the same UI patterns with inconsistent behavior and styling.',
    approach: [
      'Built atomic and compound components with typed props and Storybook documentation.',
      'Mapped design tokens from design files into code.',
      'Worked with product squads to adopt shared components in place of one-off UI.'
    ],
    result: '[METRIC] shared components adopted across [METRIC] product teams.',
    metrics: [
      { label: 'COMPONENTS', value: '[METRIC]' },
      { label: 'ADOPTION', value: '[METRIC]' }
    ]
  }
];
