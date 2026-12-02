import {
  faGithub,
  faLinkedin,
  faNodeJs,
  faReact,
  faTelegram,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';
import {
  faAward,
  faBrain,
  faCertificate,
  faCode,
  faDatabase,
  faEnvelope,
  faFileLines,
  faGraduationCap,
  faLayerGroup,
  faMobileScreenButton,
  faPhone,
  faServer,
} from '@fortawesome/free-solid-svg-icons';

export const navigation = {
  name: 'Leul Samson',
  links: [
    { title: 'Projects', link: '#projects' },
    { title: 'Capabilities', link: '#capabilities', hasMegaMenu: true },
    { title: 'Credentials', link: '#credentials' },
    { title: 'About', link: '#endorsements' },
    { title: 'Links', link: '/links' },
  ],
  megaMenuCategories: [
    {
      id: 'engineering',
      label: 'Full-Stack Engineering',
      summary:
        'Production web platforms built with React, Next.js, TypeScript, Node.js, and relational databases.',
      items: [
        { title: 'Frontend Architecture (React / Next.js)', href: '#capabilities' },
        { title: 'REST APIs & Authentication (Node / Express)', href: '#capabilities' },
        { title: 'PostgreSQL, MySQL & Prisma ORM', href: '#capabilities' },
        { title: 'Licence & Hospital Management Systems', href: '#projects' },
      ],
    },
    {
      id: 'enterprise',
      label: 'Enterprise ERP & Cloud',
      summary:
        'Containerized ERPNext deployments, background queues, and multi-service Docker Compose orchestration.',
      items: [
        { title: 'EtFruit ERPNext Platform', href: '#projects' },
        { title: 'Docker & Container Orchestration', href: '#capabilities' },
        { title: 'Redis Caching & Worker Queues', href: '#capabilities' },
        { title: 'Desktop & Cross-Platform Solutions', href: '#projects' },
      ],
    },
    {
      id: 'academic',
      label: 'Verified Credentials',
      summary:
        'BSc in Software Engineering (3.65 CGPA), 86.25% National Exit Exam, recommendation, and transcripts.',
      items: [
        { title: 'Recommendation Letter (Injibara Univ.)', href: '#credentials' },
        { title: 'Training Certificates (Life Skills & EDBIC)', href: '#credentials' },
        { title: 'National Exit Exam Results (86.25%)', href: '#credentials' },
        { title: 'Educational Files & Transcripts', href: '#credentials' },
      ],
    },
  ],
};

export const intro = {
  image: '/profile-photo.jpg',
  altImage: '/profile-graduation.png',
  slides: [
    {
      eyebrow: 'Software Engineer · Addis Ababa, Ethiopia',
      title: 'Building Reliable Full-Stack & Enterprise Software',
      description:
        'BSc in Software Engineering (3.65 CGPA · 86.25% Exit Exam). Designing scalable web platforms, ERPNext deployments, and practical digital systems.',
      ctaLabel: 'Contact Us',
      ctaLink: '#contact',
    },
    {
      eyebrow: 'Enterprise Systems · EtFruit & Healthcare',
      title: 'Containerized ERPNext & Clinical Platforms',
      description:
        'Delivering multi-container Frappe/ERPNext architectures, role-based Hospital Management Systems, and automated workflow portals.',
      ctaLabel: 'Explore Projects',
      ctaLink: '#projects',
    },
    {
      eyebrow: 'Verified Graduate · Injibara University 2026',
      title: 'Engineered With Clean Architecture & Precision',
      description:
        'Former Software Engineering Intern at Addis Ababa Innovation & Technology Development Bureau with hands-on AI/ML and database integration experience.',
      ctaLabel: 'View Credentials',
      ctaLink: '#credentials',
    },
  ],
  buttons: [
    { title: 'Contact Me', link: '#contact', isPrimary: true },
    { title: 'Resume (PDF)', link: '/Leul_Samson_CV.pdf', isPrimary: false },
  ],
};

export const projects = {
  title: 'Selected Projects',
  cards: [
    {
      title: 'EtFruit ERPNext Platform',
      tag: 'Enterprise ERP · Docker',
      description:
        'Containerized Frappe and ERPNext deployment for EtFruit operations with Nginx, Gunicorn, MariaDB, Redis, and background workers.',
      image: '/etfruit-poster.jpg',
      hoverGif: '/etfruit-preview.gif',
      github: 'https://github.com/AG-Technology/erp-next-etfruit',
    },
    {
      title: 'Licence Management System',
      tag: 'Full-Stack · React & PostgreSQL',
      description:
        'Full-stack licence management platform digitizing registration, application processing, approval, and renewal workflows.',
      image: '/licence-mng-1.png',
      github: 'https://github.com/Leulsamson/licence-management-system',
      demo: 'https://licence-management-system-one.vercel.app',
    },
    {
      title: 'Hospital Management System',
      tag: 'Next.js · Prisma & TypeScript',
      description:
        'Role-based clinical and pharmacy management application built with Next.js, TypeScript, Prisma, Zod, and PostgreSQL.',
      image: '/hms.png',
      github: 'https://github.com/Leulsamson/hospital-management-system',
      demo: 'https://hospital-management-system-snowy-nu.vercel.app',
    },
    {
      title: 'Utility Damage Reporting System',
      tag: 'Web & Mobile · React Native',
      description:
        'Cross-platform reporting system for tracking water, electricity, and road utility damage with JWT authentication.',
      image: '/smart.jpg',
      github: 'https://github.com/Leulsamson/utility-damage-reporting-system',
    },
    {
      title: 'Municipality Land Administration',
      tag: 'Desktop · VB.NET & SQL Server',
      description:
        'Desktop land administration system for managing property registration, ownership transfers, payments, and reports.',
      image: '/municipality-2.png',
      github:
        'https://github.com/Leulsamson/municipality-land-administration-system-for-organizations',
    },
    {
      title: 'Leulsamson GitHub Profile',
      tag: 'Open Source',
      description:
        'Profile configuration, engineering overview, and documentation for my open-source repositories.',
      image: '/licence-mng-2.png',
      github: 'https://github.com/Leulsamson/Leulsamson',
    },
  ],
};

export const flipCapabilities = {
  eyebrow: 'Core Capabilities',
  title: 'Full-Lifecycle Software Engineering',
  description:
    'From responsive Next.js interfaces and RESTful backends to containerized ERPNext infrastructure and applied machine learning.',
  cards: [
    {
      title: 'Frontend & Mobile UI',
      icon: faReact,
      backLinks: ['React & Next.js', 'TypeScript & JavaScript', 'React Native & Flutter', 'Bootstrap & Tailwind CSS'],
    },
    {
      title: 'Backend & APIs',
      icon: faServer,
      backLinks: ['Node.js & Express.js', 'REST APIs & JWT Auth', 'Zod Schema Validation', 'PHP & Java Services'],
    },
    {
      title: 'Databases & ERP',
      icon: faDatabase,
      backLinks: ['PostgreSQL & MySQL', 'MongoDB & Firebase', 'Docker & Frappe ERPNext', 'Redis & Kafka Queues'],
    },
    {
      title: 'AI, ML & Desktop',
      icon: faBrain,
      backLinks: ['Python, NumPy & Pandas', 'Scikit-learn & H2O.ai', 'C# & Visual Basic .NET', 'Git, GitHub & Jira'],
    },
  ],
};

export const endorsements = {
  eyebrow: 'Background & References',
  title: 'Proven Academic & Industry Experience',
  description:
    'Graduated from Injibara University with a 3.65 CGPA and 86.25% National Exit Exam score, backed by real-world R&D internship delivery.',
  ctaLabel: 'Download Resume',
  ctaLink: '/Leul_Samson_CV.pdf',
  cards: [
    {
      name: 'Addis Ababa Innovation & Technology Development Bureau',
      role: 'Software Engineer Intern · Jan – May 2025',
      quote:
        'Developed and tested Hospital Management System modules, integrated relational databases, and collaborated with the R&D team on AI/ML patient-survival experiments.',
      badge: 'Industry Internship',
    },
    {
      name: 'Injibara University · Dept. of Software Engineering',
      role: 'BSc Software Engineering · 3.65 CGPA · 86.25% Exit Exam',
      quote:
        'Recommended without reservation by Department Head Amsalu Tessema (MSc) for strong academic performance, software architecture, and analytical problem solving.',
      badge: 'Academic Excellence',
    },
  ],
};

export const techStack = [
  { name: 'Python', icon: 'python/python-original.svg' },
  { name: 'Java', icon: 'java/java-original.svg' },
  { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'typescript/typescript-original.svg' },
  { name: 'React', icon: 'react/react-original-wordmark.svg' },
  { name: 'Next.js', icon: 'nextjs/nextjs-original.svg' },
  { name: 'Node.js', icon: 'nodejs/nodejs-original-wordmark.svg' },
  { name: 'PostgreSQL', icon: 'postgresql/postgresql-original-wordmark.svg' },
  { name: 'MySQL', icon: 'mysql/mysql-original-wordmark.svg' },
  { name: 'Docker', icon: 'docker/docker-original-wordmark.svg' },
  { name: 'Flutter', icon: 'flutter/flutter-original.svg' },
  { name: 'Git', icon: 'git/git-original.svg' },
];

export const credentials = {
  title: 'Credentials & Academic Records',
  ctaLabel: 'View All Records',
  items: [
    {
      id: 'recommendation',
      category: 'Endorsement',
      title: 'Official Recommendation Letter',
      meta: 'Amsalu Tessema (MSc) · Injibara University · June 27, 2026',
      description:
        'Formal department endorsement from the Head of Software Engineering at Injibara University.',
      actionLabel: 'View Recommendation Letter',
      icon: faFileLines,
      thumb: '/documents/recommendation-letter.jpg',
      type: 'images',
      files: [
        {
          src: '/documents/recommendation-letter.jpg',
          caption: 'Official Recommendation Letter — Head of Software Engineering, Injibara University',
        },
      ],
    },
    {
      id: 'certificates',
      category: 'Training (2)',
      title: 'Life Skills & Entrepreneurship Certificates',
      meta: 'Injibara University · Psychology Dept. & EDBIC',
      description:
        'Click to view both the Life Skills Training and Youth Entrepreneurship Training certificates together.',
      actionLabel: 'View Both Certificates Together',
      icon: faCertificate,
      thumb: '/documents/certificate-entrepreneurship.jpg',
      type: 'images',
      files: [
        {
          src: '/documents/certificate-life-skills.jpg',
          caption: 'Certificate of Participation — Life Skills Training (April 2026)',
        },
        {
          src: '/documents/certificate-entrepreneurship.jpg',
          caption: 'Certificate of Completion — Youth Entrepreneurship Training (June 2018 E.C)',
        },
      ],
    },
    {
      id: 'exit-exam',
      category: 'National Exam',
      title: 'Exit Exam Results — 86.25% PASS',
      meta: 'FDRE Ministry of Education · Software Engineering',
      description:
        'Official Exit Examination Certificate issued by the Ministry of Education with QR verification.',
      actionLabel: 'View Exit Exam Certificate',
      icon: faAward,
      thumb: '/hms.png',
      type: 'pdf',
      pdfSrc: '/documents/exit-exam-certificate.pdf',
      summary: [
        { label: 'Candidate', value: 'Leul Samson Fekadu' },
        { label: 'Institution', value: 'Injibara University' },
        { label: 'Exam Topic', value: 'Software Engineering' },
        { label: 'Score & Status', value: '86.25% — PASS' },
      ],
    },
    {
      id: 'education-files',
      category: '6 Records',
      title: 'Educational Files & Transcripts',
      meta: 'BSc Temporary Degree through Grade 8 Certificate',
      description:
        'Complete 6-page academic dossier: BSc Graduation Certificate (3.65 CGPA), SSLE, EGSECE, and Grade 8–12 transcripts.',
      actionLabel: 'Open Educational Files',
      icon: faGraduationCap,
      thumb: '/licence-mng-1.png',
      type: 'pdf',
      pdfSrc: '/documents/educational-credentials.pdf',
      summary: [
        { label: 'Page 1', value: 'BSc Software Engineering Temporary Certificate (CGPA 3.65, Exit Exam 86.25%)' },
        { label: 'Page 2', value: 'Secondary School Leaving Examination (SSLE, 2021 / 2013 E.C)' },
        { label: 'Page 3', value: 'Ethiopian General Secondary Education Certificate (Very Great Distinction)' },
        { label: 'Pages 4–6', value: 'Grade 8 Regional Certificate, Grade 9–10 & Grade 11–12 Transcripts' },
      ],
    },
  ],
};

export const contact = {
  title: 'Get in touch',
  email: 'leuls4345@gmail.com',
  phone: '+251 922 774 372',
  location: 'Addis Ababa, Ethiopia',
  description:
    'Software Engineer building full-stack web applications, ERPNext deployments, and reliable digital systems.',
  buttons: [
    {
      title: 'leuls4345@gmail.com',
      link: 'mailto:leuls4345@gmail.com',
      icon: faEnvelope,
    },
    {
      title: 'GitHub',
      link: 'https://github.com/Leulsamson/',
      icon: faGithub,
    },
    {
      title: 'LinkedIn',
      link: 'https://www.linkedin.com/in/leul-samson-6373b8319/',
      icon: faLinkedin,
    },
    {
      title: 'X',
      link: 'https://x.com/LeulSamson26569',
      icon: faTwitter,
    },
    {
      title: 'Telegram',
      link: 'https://t.me/Leulsamsss',
      icon: faTelegram,
    },
    {
      title: 'Call',
      link: 'tel:+251922774372',
      icon: faPhone,
    },
  ],
};

export const SEO = {
  title: "Leul Samson — Software Engineer",
  description:
    'Software Engineer building full-stack web applications, ERPNext deployments, and practical digital tools.',
  image: '/profile-photo.jpg',
};

export const links = {
  image: '/profile-photo.jpg',
  title: 'Leul Samson',
  description: 'Software Engineer · Full-Stack Developer',
  cards: [
    {
      title: 'My GitHub',
      link: 'https://github.com/Leulsamson/',
      icon: faGithub,
    },
    {
      title: 'Email: leuls4345@gmail.com',
      link: 'mailto:leuls4345@gmail.com',
      icon: faEnvelope,
    },
    {
      title: 'LinkedIn',
      link: 'https://www.linkedin.com/in/leul-samson-6373b8319/',
      icon: faLinkedin,
    },
    {
      title: 'X',
      link: 'https://x.com/LeulSamson26569',
      icon: faTwitter,
    },
    {
      title: 'Telegram',
      link: 'https://t.me/Leulsamsss',
      icon: faTelegram,
    },
    {
      title: 'Call: +251 922 774 372',
      link: 'tel:+251922774372',
      icon: faPhone,
    },
  ],
};
