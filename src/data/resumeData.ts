// Mirrors public/Venkadesh-Sakthivel-Resume.pdf. Keep both in sync when the resume changes.
// Text wrapped in **double asterisks** is rendered bold, as in the PDF.

export const RESUME_PDF_URL = '/Venkadesh-Sakthivel-Resume.pdf';
export const RESUME_PDF_FILENAME = 'Venkadesh-Sakthivel-Resume.pdf';

export const resumeData = {
  name: 'Venkadesh Sakthivel',
  title: 'Senior Frontend Developer',
  email: 'venkadeshrenugadevi@gmail.com',
  phone: '+919597387929',
  location: 'Tiruchirappalli',
  linkedin: 'https://www.linkedin.com/in/venkadesh-s-sakthivel/',

  skills: [
    { group: 'Frontend Technologies', items: 'React.js, Next.js, JavaScript (ES6+), TypeScript, HTML5, CSS3' },
    { group: 'State Management', items: 'React Query (TanStack), Zustand' },
    { group: 'Tools', items: 'Git, Webpack, Vite, Jenkins, Postman, Storybook, GitHub Actions' },
    { group: 'Testing', items: 'Jest, React Testing Library' },
    { group: 'AI Tools', items: 'Cursor, Kiro, Claude' },
  ],

  experience: [
    {
      company: 'Freshworks',
      location: 'Chennai',
      role: 'Senior Frontend Developer',
      period: 'Oct 2025 - Present',
      bullets: [
        'Ensuring a stable release for the **Channels** product through critical bug resolution.',
        'Designed and implemented **pre-chat form auto-fill functionality** using **JWT authentication payload**, reducing manual user input and improving user experience and onboarding efficiency by ~30%.',
        'Developed **chatbot file attachment feature** enabling secure file uploads, enhancing conversational workflows and supporting document-driven interactions.',
        'Engineered **automated agent response time calculation system** using historical chat data, displaying real-time response time previews to users and improving transparency and SLA expectations.',
        'Led the end-to-end development and rollout of **Proactive Webchat Campaigns** as part of a large-scale migration from a legacy platform to Freshdesk, owning technical implementation, integration, and production delivery.',
        'Delivered comprehensive accessibility support within one month using AI-assisted development, **achieving WCAG/WPAT certification** and successfully enabling customer onboarding.',
      ],
    },
    {
      company: 'Kissflow',
      location: 'Chennai',
      role: 'Senior Software Engineer, Frontend',
      period: 'May 2021 - Oct 2025',
      bullets: [
        'Led development of a **grid layout page builder**, reducing layout configuration **time by 50%** and empowering non-IT users to build applications more efficiently.',
        'Refactored core architecture using **React Query (TanStack)** to improve app speed and data **performance by 50%**.',
        'Took end-to-end **ownership** of the **page module**, including the data model.',
        'Engineered a drag-and-drop **widget tree view** with full context menu support (copy, paste, delete), improving layout flexibility and reducing **design time by 30%**. Enhanced user experience by enabling effortless layout restructuring.',
        'Implemented **copy-paste behavior** in the page builder area within a **single day** and delivered it to users, reducing layout creation time by **70%** and boosting productivity.',
        'Engineered support for **local page level variables** with multiple data types, reducing global variable dependency and enabling scoped logic across events and components.',
        'Engineered **no-code conditional visibility**, replacing JS logic for widget show/hide and reducing **JS usage by 40%**.',
        'Developed an extendable **chart component** using Apache ECharts, ensuring visual consistency and solving major UX challenges across reporting features.',
        'Built and maintained a **scalable design system using Storybook**, increasing **UI consistency by 60%** and cutting dev time across teams.',
        'Implemented **right-to-left (RTL) language support** across the entire product, enabling support for **2 new languages** and expanding the potential user base by an estimated **1000+ users**.',
      ],
    },
  ],

  initiatives: [
    '**Mentored junior** engineers through technical guidance, code reviews, and workshops on frontend development and CSS architecture.',
    '**Delivered technical presentations** on TanStack Query, state management, and testing strategies to enhance team proficiency.',
    'Built a GitHub dashboard to track developer contributions using the pull-request-stats [**Tech Stack: Next.js, MongoDB D1, GitHub Actions**]',
    'AI Hackathon Project – Custom Component Generation [**Tech Stack: React.js, Gemini 2.5 Pro, OpenAI**]',
  ],

  awards: [
    { title: 'Star Performer', year: '2022', note: 'Recognized for product-level contributions at Kissflow' },
    { title: 'Engineering Rockstar', year: '2023', note: 'Altius Awards for standout engineering performance' },
    { title: 'Best Performer of Quarter', year: '2024', note: 'Internal recognition for leadership and delivery' },
  ],

  education: {
    school: 'Kongunadu College of Engineering and Technology',
    degree: 'Bachelor of Engineering in Electronics and Communication Engineering',
    period: '2017 - 2021',
    score: '7.89 CGPA',
  },
};
