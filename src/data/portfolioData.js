export const RESUME_PATH = '/DEVIPRIYA_T_P_RESUME.pdf';
export const RESUME_FILENAME = 'DEVIPRIYA_T_P_RESUME.pdf';

export const PERSONAL_INFO = {
  brand: 'DTP',
  name: 'Devipriya T P',
  title: 'Computer Science and Engineering Student | Aspiring Software Developer',
  email: 'devipriyad413@gmail.com',
  emailHref: 'mailto:devipriyad413@gmail.com',
  phone: '9363080766',
  phoneHref: 'tel:9363080766',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, Tamil Nadu',
  github: 'https://github.com/DEVIPRIYA-T-P',
  linkedin: 'https://www.linkedin.com/in/devipriya-t-p-9b7596338',
  instagram: 'https://www.instagram.com/dp_devipriya_thiru?jplx=NmNlZ2twM2t4czVh',
  heroRoles: [
    'Computer Science & Engineering Student',
    'Aspiring Software Developer',
    'Problem Solver',
  ],
  heroDescription:
    'Passionate about building meaningful applications, exploring AI technologies, and turning ideas into practical solutions.',
  aboutText:
    "I'm a motivated Computer Science and Engineering student at Sri Sai Ram Institute of Technology. I enjoy exploring new technologies, developing web applications, solving programming challenges, and learning about Artificial Intelligence and Machine Learning. I believe in continuous learning and improving my technical skills through practical projects and experiences.",
  profileDetails: [
    { label: 'Degree', value: 'B.E. Computer Science and Engineering' },
    { label: 'College', value: 'Sri Sai Ram Institute of Technology' },
    { label: 'Graduation', value: '2028' },
    { label: 'CGPA', value: '9.26' },
    { label: 'Location', value: 'Chennai, Tamil Nadu' },
  ],
};

export const HERO_STATS = [
  {
    value: 9.26,
    decimals: 2,
    suffix: '',
    label: 'CGPA',
    accent: 'from-violet-400 via-purple-400 to-fuchsia-400',
  },
  {
    value: 950,
    decimals: 0,
    suffix: '+',
    label: 'Problems Solved',
    accent: 'from-pink-400 via-rose-400 to-amber-300',
  },
  {
    value: 1,
    decimals: 0,
    suffix: '',
    label: 'Hackathon Winner',
    accent: 'from-cyan-400 via-sky-400 to-indigo-400',
  },
];

export const EDUCATION_LIST = [
  {
    id: 'be-cse',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sri Sai Ram Institute of Technology, Chennai, Tamil Nadu.',
    period: '2024–2028',
    scoreLabel: 'CGPA',
    scoreValue: '9.26',
    gradient: 'from-violet-500 via-fuchsia-500 to-cyan-500',
    badgeColor: 'text-violet-300 border-violet-500/40 bg-violet-500/10',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'Bharathi Matric Higher Secondary School.',
    period: '2024',
    scoreLabel: 'Percentage',
    scoreValue: '89.5%',
    gradient: 'from-fuchsia-500 via-pink-500 to-rose-500',
    badgeColor: 'text-pink-300 border-pink-500/40 bg-pink-500/10',
  },
  {
    id: 'sslc',
    degree: 'Secondary Education',
    institution: 'Jai Hind Matric High School.',
    period: '2022',
    scoreLabel: 'Percentage',
    scoreValue: '95.2%',
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    badgeColor: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for software development & problem solving',
    gradient: 'from-violet-500/20 via-purple-500/10 to-fuchsia-500/20',
    borderGlow: 'hover:border-violet-400/50',
    accentColor: 'text-violet-300',
    skills: [
      {
        name: 'Python',
        level: 'Intermediate',
        iconKey: 'python',
        gradient: 'from-violet-500 to-cyan-400',
        description: 'AI/ML workflows, backend scripting & algorithmic problem solving',
      },
      {
        name: 'Java',
        level: 'Intermediate',
        iconKey: 'java',
        gradient: 'from-fuchsia-500 to-orange-400',
        description: 'Object-oriented programming & data structures practice',
      },
      {
        name: 'C',
        level: null,
        iconKey: 'c',
        gradient: 'from-cyan-500 to-blue-500',
        description: 'Foundational systems & procedural programming',
      },
      {
        name: 'SQL',
        level: null,
        iconKey: 'sql',
        gradient: 'from-indigo-500 to-purple-500',
        description: 'Relational querying & structured data management',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Building structured, responsive frontend interfaces',
    gradient: 'from-pink-500/20 via-fuchsia-500/10 to-rose-500/20',
    borderGlow: 'hover:border-pink-400/50',
    accentColor: 'text-pink-300',
    skills: [
      {
        name: 'HTML',
        level: null,
        iconKey: 'html',
        gradient: 'from-rose-500 to-amber-400',
        description: 'Semantic markup & accessible page architecture',
      },
      {
        name: 'CSS',
        level: null,
        iconKey: 'css',
        gradient: 'from-cyan-400 to-blue-500',
        description: 'Responsive layouts, visual styling & modern UI design',
      },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    subtitle: 'Analytical mindset & execution discipline',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/20',
    borderGlow: 'hover:border-cyan-400/50',
    accentColor: 'text-cyan-300',
    skills: [
      {
        name: 'Problem Solving',
        level: null,
        iconKey: 'problem-solving',
        gradient: 'from-emerald-400 to-cyan-500',
        description: '950+ coding challenges solved with structured debugging in skillrack',
      },
      {
        name: 'Time Management',
        level: null,
        iconKey: 'time-management',
        gradient: 'from-purple-400 to-pink-500',
        description: 'Balancing coursework, internships & hackathon deliverables',
      },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'infosys-springboard',
    company: 'Infosys Springboard',
    role: 'AI/ML Intern',
    duration: '21 July 2026 – 28 September 2026',
    project: 'AI Support Ticket Management Agent',
    accent: 'from-cyan-500 via-blue-500 to-violet-500',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    highlights: [
      'Worked on an AI-powered Support Ticket Management Agent.',
      'Focused on automating ticket classification, prioritization and resolution.',
      'Worked on role-based access and intelligent ticket management to improve support efficiency.',
    ],
  },
  {
    id: 'oasis-infobyte',
    company: 'Oasis Infobyte',
    role: 'Web Development and Designing Intern',
    duration: '5 October 2025 – 15 November 2025',
    project: null,
    accent: 'from-fuchsia-500 via-purple-500 to-pink-500',
    badgeBg: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
    highlights: [
      'Developed basic web projects including a landing page, personal portfolio website and temperature converter using HTML and CSS.',
      'Gained practical experience in web design, layout structuring and responsive styling.',
      'Improved understanding of frontend development and user interface design.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'fixit',
    title: 'FixIt – AI-Powered Campus Maintenance Reporting System',
    shortTag: 'Full-Stack + Gemma 4 AI',
    visualType: 'fixit',
    accent: 'from-violet-500 via-fuchsia-500 to-cyan-400',
    technologies: ['React.js', 'JavaScript', 'MongoDB', 'Gemma 4 AI'],
    descriptionPoints: [
      'Developed a web application to report, track and manage campus maintenance issues.',
      'Integrated Gemma 4 AI for semantic duplicate detection and intelligent technician assignment.',
      'Implemented role-based access, priority tracking and SLA-based escalation.',
    ],
    githubUrl: 'https://github.com/G-MADHUMITHA20/FixIT',
  },
  {
    id: 'support-ai-agent',
    title: 'AI Support Ticket Management Agent – Infosys Springboard',
    shortTag: 'AI Agent + Multi-Role ITSM',
    visualType: 'support-ai',
    accent: 'from-cyan-400 via-blue-500 to-purple-500',
    // Strictly verified from https://github.com/DEVIPRIYA-T-P/support_ai_agent_new_infosys
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Python',
      'Django',
      'Django REST Framework',
      'MongoDB',
      'Gemini AI',
    ],
    descriptionPoints: [
      'AI-powered support ticket management.',
      'Ticket classification and prioritization.',
      'Role-based access.',
      'Intelligent ticket management to improve support efficiency.',
    ],
    githubUrl: 'https://github.com/DEVIPRIYA-T-P/support_ai_agent_new_infosys',
  },
  {
    id: 'temperature-converter',
    title: 'Temperature Converter Web Application',
    shortTag: 'Frontend Web Utility',
    visualType: 'temp-converter',
    accent: 'from-pink-500 via-rose-500 to-amber-400',
    technologies: ['HTML', 'CSS'],
    descriptionPoints: [
      'Developed a web-based temperature converter to convert values between Celsius, Fahrenheit and Kelvin.',
      'Designed a simple and interactive user interface.',
    ],
    githubUrl: 'https://github.com/DEVIPRIYA-T-P/OIBSIP-Level-1-Task-3',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'hackathon-winner',
    title: 'Hackathon Winner',
    description: 'Winner of 1 Hackathon.',
    counterValue: 1,
    counterSuffix: '',
    counterLabel: 'Win',
    icon: 'trophy',
    gradient: 'from-amber-400 via-pink-500 to-violet-600',
    glowColor: 'rgba(244, 114, 182, 0.28)',
  },
  {
    id: 'innovahack',
    title: 'Innovahack',
    description: 'Selected as an Innovahack Finalist.',
    counterValue: null,
    counterLabel: 'Finalist',
    icon: 'sparkles',
    gradient: 'from-violet-500 via-purple-500 to-indigo-500',
    glowColor: 'rgba(139, 92, 246, 0.28)',
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon',
    description: 'Selected for the second round of Smart India Hackathon (SIH).',
    counterValue: null,
    counterLabel: 'Round 2',
    icon: 'award',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    glowColor: 'rgba(56, 189, 248, 0.28)',
  },
  {
    id: 'skillrack',
    title: 'Problem Solving',
    description: 'Solved 950+ problems on SkillRack.',
    counterValue: 950,
    counterSuffix: '+',
    counterLabel: 'Problems Solved',
    icon: 'flame',
    gradient: 'from-fuchsia-500 via-rose-500 to-cyan-400',
    glowColor: 'rgba(236, 72, 153, 0.28)',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
