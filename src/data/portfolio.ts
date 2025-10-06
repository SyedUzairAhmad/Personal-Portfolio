import { Project, Skill, Experience, NavItem } from '@/types';
import { 
  ReactIcon, 
  NodeJSIcon, 
  PythonIcon, 
  CodeBracketIcon
} from '@/components/icons';

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const skills: Skill[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    level: 95,
    icon: ReactIcon,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    level: 90,
    icon: CodeBracketIcon,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    level: 85,
    icon: ReactIcon,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    level: 88,
    icon: NodeJSIcon,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    level: 82,
    icon: PythonIcon,
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Tools',
    level: 78,
    icon: CodeBracketIcon,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Tools',
    level: 80,
    icon: CodeBracketIcon,
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    category: 'Backend',
    level: 75,
    icon: CodeBracketIcon,
  },
];

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, product management, and real-time inventory tracking.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'TypeScript'],
    liveUrl: 'https://example-ecommerce.com',
    githubUrl: 'https://github.com/johndoe/ecommerce-platform',
    featured: true,
  },
  {
    id: 'task-management-app',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    technologies: ['React', 'Firebase', 'Material-UI', 'TypeScript'],
    liveUrl: 'https://example-tasks.com',
    githubUrl: 'https://github.com/johndoe/task-manager',
    featured: true,
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'A responsive weather dashboard with location-based forecasts, interactive maps, and historical weather data visualization.',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
    technologies: ['React', 'D3.js', 'OpenWeather API', 'Tailwind CSS'],
    liveUrl: 'https://example-weather.com',
    githubUrl: 'https://github.com/johndoe/weather-dashboard',
  },
  {
    id: 'social-media-analytics',
    title: 'Social Media Analytics',
    description: 'A comprehensive analytics platform for social media performance tracking with custom dashboards and automated reporting.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    technologies: ['Python', 'Django', 'PostgreSQL', 'Chart.js'],
    liveUrl: 'https://example-analytics.com',
    githubUrl: 'https://github.com/johndoe/social-analytics',
  },
  {
    id: 'ai-chatbot',
    title: 'AI-Powered Chatbot',
    description: 'An intelligent chatbot with natural language processing capabilities, built using modern AI frameworks and deployed on cloud infrastructure.',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop',
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/johndoe/ai-chatbot',
  },
  {
    id: 'blockchain-voting',
    title: 'Blockchain Voting System',
    description: 'A secure and transparent voting system built on blockchain technology, ensuring immutable and verifiable election results.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=400&fit=crop',
    technologies: ['Solidity', 'Web3.js', 'React', 'Ethereum'],
    githubUrl: 'https://github.com/johndoe/blockchain-voting',
  },
];

export const experiences: Experience[] = [
  {
    id: 'senior-fullstack',
    title: 'Senior Full-Stack Developer',
    company: 'TechCorp Solutions',
    period: '2022 - Present',
    description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and architecting system solutions.',
    current: true,
  },
  {
    id: 'fullstack-dev',
    title: 'Full-Stack Developer',
    company: 'StartupXYZ',
    period: '2020 - 2022',
    description: 'Developed and maintained multiple client projects using modern web technologies. Collaborated with design and product teams to deliver high-quality solutions.',
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Developer',
    company: 'WebAgency Pro',
    period: '2018 - 2020',
    description: 'Specialized in creating responsive and interactive user interfaces. Worked with various clients to bring their digital visions to life.',
  },
  {
    id: 'junior-dev',
    title: 'Junior Developer',
    company: 'CodeCraft Inc',
    period: '2017 - 2018',
    description: 'Started my professional journey learning modern web development practices and contributing to team projects.',
  },
];