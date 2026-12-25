import {
  Atom,
  BookOpen,
  BrainCircuit,
  Braces,
  BriefcaseBusiness,
  Cloud,
  Code2,
  CodeXml,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  GraduationCap,
  LayoutPanelTop,
  Layers3,
  Mail,
  MapPin,
  MonitorSmartphone,
  Phone,
  Send,
  Server,
  TerminalSquare,
  Triangle,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react'
import expenseFlowImage from '../assets/ExpenseFlow.png'
import resolveNowImage from '../assets/ResolveNow.png'
import MindLensImage from '../assets/MindLens_AI.png'
import resumeForgeImage from '../assets/ResumeForge.png'
import resumePdf from '../assets/Rohit_Resume.pdf'

export const profile = {
  name: 'Rohit Hazra',
  shortName: 'Rohit',
  title: 'MERN Full Stack Developer',
  availability: 'Open to Internships & Full-Time Roles',
  intro:
    'I build modern, responsive web applications with the MERN stack, leveraging AI tools to create scalable solutions and deliver better user experiences.',
  resumeHref: resumePdf,
  location: 'Balasore, Odisha, 756083',
  email: 'l.rohit.hazra@gmail.com',
  phone: '+91 9692332032',
  linkedin: 'https://www.linkedin.com/in/rohit-hazra-3b9615317/',
  github: 'https://github.com/rohit-hazra',
}

export const socials = [
  { label: 'GitHub', href: profile.github, brandIcon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, brandIcon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export const stats = [
  { value: 2, suffix: '', label: 'Internships completed' },
  { value: 3, suffix: '+', label: 'MERN projects built' },
  { value: 2027, suffix: '', label: 'B.Tech graduation' },
]

export const aboutInfo = [
  ['Name', profile.name],
  ['Role', profile.title],
  ['Education', 'B.Tech in Computer Science & Engineering'],
  ['University', 'BPUT, Rourkela'],
  ['Location', profile.location],
  ['Experience', '2 Internships'],
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: MonitorSmartphone,
    accent: 'cyan',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    accent: 'blue',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'],
  },
  {
    title: 'Database',
    icon: Database,
    accent: 'violet',
    skills: ['MongoDB', 'SQL', 'Schema Design', 'Data Modeling'],
  },
  {
    title: 'Programming',
    icon: Code2,
    accent: 'cyan',
    skills: ['Python', 'C', 'Java', 'Problem Solving', 'Logic Building'],
  },
  {
    title: 'Version Control',
    icon: GitBranch,
    accent: 'blue',
    skills: ['Git', 'GitHub', 'Branching', 'Collaboration'],
  },
  {
    title: 'Core CS',
    icon: BrainCircuit,
    accent: 'violet',
    skills: ['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'Computer Architecture'],
  },
  {
    title: 'AI & Dev Tools',
    icon: TerminalSquare,
    accent: 'cyan',
    skills: ['ChatGPT (GPT-4)', 'Google Gemini 2.5', 'DeepSeek', 'VS Code', 'Vercel'],
  },
]

export const projects = [
  {
    title: 'ResolveNow',
    category: 'Full-Stack Platform',
    description:
      'A web-based complaint management platform for submitting, tracking, and resolving complaints with secure authentication and role-based access.',
    stack: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Secure user authentication',
      'Role-based complaint management',
      'Responsive tracking interface',
    ],
    github: 'https://github.com/rohit-hazra/ResolveNow',
    demo: '#',
    metric: 'Complaint workflow',
    image: resolveNowImage,
  },
  {
    title: 'ExpenseFlow',
    category: 'MERN Finance App',
    description:
      'A full-stack expense tracker that helps users manage income, expenses, budgets, and financial insights through a clean dashboard.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    features: [
      'Income and expense tracking',
      'Budget-focused dashboard',
      'Insight-driven financial overview',
    ],
    github: "https://github.com/rohit-hazra/ExpenseFlow",
    demo: 'https://expense-flow-khaki.vercel.app/',
    metric: 'Personal finance UI',
    image: expenseFlowImage,
  },
  {
    title: 'MindLens AI',
    category: 'Explainable AI Research System',
    description:
      'A context-aware, explainable deep-learning system for analysing suicidal-ideation signals in social-media captions. It is designed as a research-oriented support tool, not a clinical diagnosis tool.',
    stack: [
      'React',
      'Express.js',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'DistilRoBERTa',
      'BiGRU',
      'Context Attention',
    ],
    features: [
      'Context-aware caption analysis',
      'DistilRoBERTa, BiGRU, and context-attention model pipeline',
      'React interface connected to FastAPI model inference',
      'Explainability-focused prediction output',
    ],
    github: "https://github.com/rohit-hazra/MindLensAI",
    demo: '#',
    metric: 'AI inference workflow',
    image: MindLensImage,
  },
  {
    title: 'ResumeForge',
    category: 'Resume Builder Application',
    description:
      'A React-based resume builder that helps users create professional, structured resumes with an intuitive editing experience and downloadable PDF output.',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    features: [
      'Interactive resume customization',
      'Professional resume templates',
      'PDF resume generation and download',
    ],
    github: 'https://github.com/rohit-hazra/ResumeForge',
    demo: 'https://resume-forge-peach.vercel.app/',
    metric: 'Resume creation workflow',
    image: resumeForgeImage,
  },
]

export const experience = [
  {
    title: 'Web Design & Development Intern',
    meta: 'Oasis Infobyte',
    period: 'December 2025 - January 2026',
    icon: BriefcaseBusiness,
    copy:
      'Developed responsive web interfaces, built reusable frontend components, and improved UI consistency using HTML, CSS, JavaScript, and Tailwind CSS.',
    responsibilities: [
      'Developed responsive web interfaces.',
      'Built reusable frontend components.',
      'Worked with HTML, CSS, JavaScript, and Tailwind CSS.',
      'Improved UI consistency and responsiveness.',
    ],
  },
  {
    title: 'Software Developer Intern',
    meta: 'Integrated Test Range (ITR) - DRDO',
    period: 'June 2026 - July 2026',
    icon: Workflow,
    copy:
      'Worked on software development tasks in a real engineering environment, assisting with technical solutions and strengthening practical problem-solving skills.',
    responsibilities: [
      'Worked on software development projects.',
      'Assisted in developing technical solutions.',
      'Collaborated on real-world engineering tasks.',
      'Improved problem-solving and software development skills.',
    ],
  },
]

export const education = [
  {
    title: '10th',
    meta: 'Ramprasad Govt. High School, Baliapal, Balasore',
    period: 'Completed 2021',
    icon: BookOpen,
    copy: 'Built the academic foundation for science, mathematics, and structured learning.',
  },
  {
    title: 'Higher Secondary (+2)',
    meta: 'Laxmi Narayan Higher Secondary School, Jamsuli, Balasore',
    period: 'Completed 2023',
    icon: GraduationCap,
    copy: 'Completed higher secondary studies with a focus on preparing for engineering education.',
  },
  {
    title: 'Bachelor of Technology',
    meta: 'Computer Science & Engineering, Balasore College of Engineering & Technology',
    period: '2023 - 2027',
    icon: Layers3,
    copy: 'Pursuing CSE at a college affiliated to Biju Patnaik University of Technology (BPUT).',
  },
]

export const certifications = [
  {
    title: 'RAG Course for Beginners',
    issuer: 'Simplilearn SkillUp',
    issuedOn: 'Nov 2026',
    type: 'Course Certificate',
  },
  {
    title: 'Summer Internship',
    issuer: 'Integrated Test Range (ITR) - DRDO',
    issuedOn: 'Jul 2026',
    type: 'Internship Certificate',
  },
  {
    title: 'Getting Started With Artificial Intelligence',
    issuer: 'IBM',
    issuedOn: 'Aug 2026',
    type: 'Professional Certificate',
  },
  {
    title: 'Web Development & Design',
    issuer: 'Oasis Infobyte',
    issuedOn: 'Jan 2026',
    type: 'Internship Certificate',
  },
]

export const achievements = [
  { value: 2, suffix: '', label: 'Internship experiences' },
  { value: 7, suffix: '+', label: 'Core technologies' },
  { value: 3, suffix: '+', label: 'Featured projects' },
  { value: 2027, suffix: '', label: 'B.Tech completion target' },
]

export const techStack = [
  { name: 'React', icon: Atom, tone: 'cyan' },
  { name: 'JavaScript', icon: Braces, tone: 'amber' },
  { name: 'Node.js', icon: Server, tone: 'green' },
  { name: 'Express.js', icon: CodeXml, tone: 'slate' },
  { name: 'MongoDB', icon: Database, tone: 'green' },
  { name: 'SQL', icon: Database, tone: 'blue' },
  { name: 'Python', icon: FileCode2, tone: 'blue' },
  { name: 'FastAPI', icon: Zap, tone: 'teal' },
  { name: 'HTML', icon: CodeXml, tone: 'orange' },
  { name: 'CSS', icon: LayoutPanelTop, tone: 'blue' },
  { name: 'Tailwind CSS', icon: Wind, tone: 'cyan' },
  { name: 'Bootstrap', icon: LayoutPanelTop, tone: 'violet' },
  { name: 'Firebase', icon: Flame, tone: 'amber' },
  { name: 'Framer Motion', icon: Zap, tone: 'pink' },
  { name: 'Git', icon: GitBranch, tone: 'orange' },
  { name: 'GitHub', brandIcon: 'github', tone: 'slate' },
  { name: 'Postman', icon: Send, tone: 'orange' },
  { name: 'Vercel', icon: Triangle, tone: 'slate' },
  { name: 'Linux', icon: TerminalSquare, tone: 'yellow' },
  { name: 'VS Code', icon: Code2, tone: 'blue' },
  { name: 'Cloud Tools', icon: Cloud, tone: 'teal' },
]

export const contactDetails = [
  { label: 'Phone', value: profile.phone, href: '#', icon: Phone },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LinkedIn', value: 'Rohit Hazra', href: profile.linkedin, brandIcon: 'linkedin' },
  { label: 'GitHub', value: 'rohit-hazra', href: profile.github, brandIcon: 'github' },
  { label: 'Location', value: profile.location, href: '#', icon: MapPin },
]
