export interface SocialLink {
  id: 'linkedin' | 'github' | 'leetcode' | 'hackerrank';
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Full Stack' | 'Cloud / Serverless' | 'AI / RAG';
  tagline: string;
  impactMetric: string;
  impactLabel: string;
  techStack: string[];
  featuredBullets: string[];
  architectureSummary: string;
  architectureFlow: ArchitectureStep[];
  keyHighlights: string[];
  githubUrl: string;
  liveUrl?: string;
  isPlaceholderLink?: boolean;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialCode?: string;
  verifyUrl: string;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  title: string;
  category: 'Hackathon' | 'Problem Solving' | 'Leadership' | 'Community';
  metric?: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  label: string;
  objectPosition?: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Gopinath S',
    initials: 'GS',
    headline: 'Building full-stack web apps, serverless AWS systems, and AI retrieval pipelines.',
    subheadline:
      'Computer Science (AI & Robotics) undergraduate at VIT Chennai with hands-on MERN internship experience, AWS Cloud Practitioner certification, and a strong foundation in algorithms and real-time systems.',
    location: 'Chennai, India',
    availability: 'Open to 2027 SWE / Full Stack / Cloud roles',
    email: 'srinigopinath2006@gmail.com',
    phone: '+91-9345540622',
    phoneHref: 'tel:+919345540622',
    /**
     * Drop your resume PDF at `public/resume.pdf` so the Download Resume button serves it.
     */
    resumeUrl: '/resume.pdf',
    /**
     * Optional portrait image: save a photo to `src/assets/profile.jpg` and import it in Hero.tsx,
     * or keep null to display the crisp GS monogram badge.
     */
    hasCustomPhoto: false,
  },

  quickStats: [
    { value: '8.38', label: 'B.Tech CGPA (VIT Chennai)' },
    { value: '200+', label: 'LeetCode Problems Solved' },
    { value: 'AWS', label: 'Certified Cloud Practitioner' },
    { value: '2×', label: 'National Hackathon Runner-up' },
  ],

  /**
   * TODO: Replace placeholder URLs with your actual profile links.
   */
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/gopinath005',
      url: 'https://www.linkedin.com/in/gopinath005/',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/The-Gopinath',
      url: 'https://github.com/The-Gopinath',
      isPlaceholder: false,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'leetcode.com/u/your-handle',
      url: 'https://leetcode.com/u/YOUR_LEETCODE_HANDLE',
      isPlaceholder: true,
    },
    {
      id: 'hackerrank',
      label: 'HackerRank',
      handle: 'Gold Python · Silver C++',
      url: 'https://www.hackerrank.com/profile/YOUR_HACKERRANK_HANDLE',
      isPlaceholder: true,
    },
  ] satisfies SocialLink[],

  education: {
    institution: 'Vellore Institute of Technology',
    location: 'Chennai, India',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    specialization: 'Specialization in AI and Robotics',
    cgpa: '8.38',
    period: 'August 2023 – May 2027',
  },

  experience: [
    {
      company: 'Celcom Solutions',
      role: 'Full Stack Developer — Intern',
      location: 'Chennai, India',
      period: 'May – June 2026',
      summary:
        'Hands-on MERN stack engineering across responsive frontend design, RESTful API development, and end-to-end project implementation.',
      highlights: [
        'Completed hands-on training in MERN stack development, gaining practical experience building full-stack web applications.',
        'Designed and developed responsive applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS.',
        'Built RESTful APIs enabling frontend-backend integration and reliable CRUD workflows.',
        'Applied full-stack concepts through independent project implementation, strengthening debugging, code organization, and web design skills.',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    },
  ] satisfies ExperienceItem[],

  /**
   * TODO: Replace placeholder GitHub repository URLs (and optional liveUrl) for each project.
   */
  projects: [
    {
      id: 'realtime-task-manager',
      title: 'Real-Time Collaborative Task Manager',
      shortTitle: 'Collaborative Task Manager',
      category: 'Full Stack',
      tagline:
        'Event-driven multi-user project & task platform with instant WebSocket sync and role-based access control.',
      impactMetric: '0',
      impactLabel: 'page refreshes via native WebSockets',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets', 'JWT'],
      featuredBullets: [
        'Built a full-stack collaborative platform using React, Node.js, Express, MongoDB, and native WebSockets for instant task synchronization across multiple users.',
        'Implemented secure JWT-based authentication, role-based project authorization, and access control mechanisms for data privacy.',
        'Integrated project management, task tracking, commenting, and activity logging modules for efficient team collaboration.',
        'Executed an event-driven architecture broadcasting task updates, status changes, and comments in real time.',
      ],
      architectureSummary:
        'Decoupled MERN backend combining REST endpoints for CRUD mutations with a stateful native WebSocket layer that authenticates connections via JWT and broadcasts scoped room events to active collaborators.',
      architectureFlow: [
        {
          label: 'React Client',
          detail: 'Optimistic task board UI with persistent WebSocket subscription and live comments.',
        },
        {
          label: 'JWT & RBAC Middleware',
          detail: 'Verifies session tokens and enforces role-based project permissions before mutations.',
        },
        {
          label: 'Express + WS Hub',
          detail: 'Persists REST CRUD operations and fans out task/status/comment events instantly.',
        },
        {
          label: 'MongoDB Store',
          detail: 'Stores projects, tasks, user roles, comment threads, and audit activity logs.',
        },
      ],
      keyHighlights: [
        'Native WebSocket event broadcasting eliminates polling and manual refreshes.',
        'Granular role-based project authorization protects private team workspaces.',
        'Unified activity logging tracks status transitions and comment history.',
      ],
      githubUrl: 'https://github.com/YOUR_GITHUB_HANDLE/realtime-task-manager',
      isPlaceholderLink: true,
    },
    {
      id: 'aws-face-attendance',
      title: 'AWS Cloud-Based Automated Face Attendance System',
      shortTitle: 'Serverless Face Attendance',
      category: 'Cloud / Serverless',
      tagline:
        'Serverless face-recognition attendance pipeline engineered for zero-server maintenance under AWS Free Tier.',
      impactMetric: '100%',
      impactLabel: 'serverless under AWS Free Tier',
      techStack: ['AWS Rekognition', 'S3', 'Lambda', 'DynamoDB', 'CloudWatch', 'SNS', 'IAM'],
      featuredBullets: [
        'Built a serverless attendance system for real-life face-based tracking using AWS Rekognition, S3, Lambda, and DynamoDB.',
        'Automated weekly attendance report generation and SNS alerts for low-attendance thresholds using CloudWatch scheduling.',
        'Strengthened scalability and security through IAM role-based access, maintaining cost-efficient performance under AWS Free Tier.',
      ],
      architectureSummary:
        'Event-driven serverless pipeline where image uploads trigger Lambda functions integrated with Rekognition for face matching, persist structured records in DynamoDB, and run scheduled CloudWatch reports with SNS threshold alerts.',
      architectureFlow: [
        {
          label: 'Amazon S3',
          detail: 'Ingests reference and capture images, firing event notifications automatically.',
        },
        {
          label: 'AWS Lambda + Rekognition',
          detail: 'Executes serverless face detection/matching with least-privilege IAM execution roles.',
        },
        {
          label: 'Amazon DynamoDB',
          detail: 'Stores timestamped attendance records with fast serverless read/write scaling.',
        },
        {
          label: 'CloudWatch + SNS',
          detail: 'Schedules weekly report jobs and dispatches automated low-attendance alerts.',
        },
      ],
      keyHighlights: [
        'Zero idle compute cost through fully serverless event-triggered AWS architecture.',
        'Least-privilege IAM role-based access hardens every service boundary.',
        'Automated weekly reporting and threshold alerts eliminate manual spreadsheet checks.',
      ],
      githubUrl: 'https://github.com/YOUR_GITHUB_HANDLE/aws-face-attendance',
      isPlaceholderLink: true,
    },
    {
      id: 'multi-doc-rag',
      title: 'AI-Powered Multi-Document RAG System',
      shortTitle: 'Multi-Document RAG System',
      category: 'AI / RAG',
      tagline:
        'LangChain retrieval-augmented generation pipeline for grounded semantic Q&A across large PDF collections.',
      impactMetric: '60+',
      impactLabel: 'PDF pages indexed for semantic Q&A',
      techStack: ['Python', 'LangChain', 'HuggingFace', 'FAISS', 'ChromaDB', 'LLMs'],
      featuredBullets: [
        'Developed a LangChain-based Retrieval-Augmented Generation pipeline for semantic question answering over 60+ pages of PDF documents.',
        'Implemented document ingestion, recursive text chunking, vector embeddings, and FAISS/ChromaDB indexing for efficient retrieval.',
        'Integrated LLMs with vector search to generate context-aware responses, improving relevance and reducing hallucinations.',
      ],
      architectureSummary:
        'Modular two-stage RAG pipeline: an offline ingestion workflow extracts and chunks multi-page PDFs into vector embeddings indexed in FAISS/ChromaDB, while an online query loop retrieves top-k semantic chunks to ground LLM answers.',
      architectureFlow: [
        {
          label: 'PDF Ingestion & Chunking',
          detail: 'Parses 60+ pages using recursive text splitting to preserve semantic boundaries.',
        },
        {
          label: 'HuggingFace Embeddings',
          detail: 'Encodes text chunks into dense semantic vectors for similarity matching.',
        },
        {
          label: 'FAISS / ChromaDB Index',
          detail: 'Performs low-latency top-k vector retrieval against incoming user queries.',
        },
        {
          label: 'Grounded LLM Generation',
          detail: 'Injects retrieved context into prompts to boost relevance and reduce hallucinations.',
        },
      ],
      keyHighlights: [
        'Recursive chunking preserves cross-paragraph context across multi-page PDFs.',
        'Swappable FAISS / ChromaDB vector store design keeps retrieval fast and modular.',
        'Context-grounded prompting noticeably lowers hallucinated answers.',
      ],
      githubUrl: 'https://github.com/YOUR_GITHUB_HANDLE/multi-doc-rag-system',
      isPlaceholderLink: true,
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      category: 'Languages',
      description: 'Core programming & algorithmic problem solving',
      items: ['C++', 'Java', 'JavaScript', 'Python'],
    },
    {
      category: 'Full Stack Web',
      description: 'End-to-end MERN & real-time applications',
      items: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'REST APIs', 'MongoDB', 'WebSockets'],
    },
    {
      category: 'Cloud, DevOps & Tools',
      description: 'Infrastructure, versioning, API testing & blockchain sandboxes',
      items: ['AWS', 'Git', 'Docker', 'Postman', 'Arduino IDE', 'Truffle', 'Ganache'],
    },
    {
      category: 'AI Frameworks',
      description: 'Foundations in retrieval-augmented generation',
      items: ['LangChain (basics)', 'HuggingFace', 'FAISS / ChromaDB'],
    },
  ] satisfies SkillGroup[],

  /**
   * TODO: Replace placeholder verification URLs with your actual badge/certificate links.
   */
  certifications: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      credentialCode: 'CLF-C02',
      verifyUrl: 'https://www.credly.com/badges/YOUR_CLF_C02_BADGE',
      isPlaceholder: true,
    },
    {
      title: 'AWS Academy Graduate — Cloud Foundations',
      issuer: 'AWS Academy',
      verifyUrl: 'https://www.credly.com/badges/YOUR_AWS_ACADEMY_BADGE',
      isPlaceholder: true,
    },
    {
      title: 'Learn C++ Programming — Beginner to Advanced — Deep Dive in C++',
      issuer: 'Udemy / Online Certification',
      verifyUrl: 'https://www.udemy.com/certificate/YOUR_CPP_CERT_ID',
      isPlaceholder: true,
    },
  ] satisfies CertificationItem[],

  achievements: [
    {
      title: 'Runner-up — Datasprint & WebSphere',
      category: 'Hackathon',
      metric: '2nd Place',
      detail: 'Secured Runner-up position in Datasprint and WebSphere, national-level hackathons conducted by VIT Chennai.',
    },
    {
      title: '200+ LeetCode Problems Solved',
      category: 'Problem Solving',
      metric: '200+',
      detail: 'Consistent algorithmic practice across data structures, dynamic programming, graphs, and problem solving.',
    },
    {
      title: 'HackerRank Language Badges',
      category: 'Problem Solving',
      metric: 'Gold · Silver',
      detail: 'Earned a Gold badge in Python and a Silver badge in C++ on HackerRank.',
    },
    {
      title: 'Captain — University Kho Kho Team',
      category: 'Leadership',
      metric: 'Captain',
      detail: 'Led and coordinated the university Kho Kho team across inter-university competitions.',
    },
    {
      title: 'Campus Event Volunteering & Organization',
      category: 'Community',
      detail: 'Engaged in volunteering and organizational activities supporting the successful execution of campus events.',
    },
  ] satisfies AchievementItem[],

  /**
   * Gallery photos matched directly to files in `public/gallery/`.
   * Labels match each image filename (without extension).
   */
  gallery: [
    {
      id: 'datasprint',
      src: '/gallery/Datasprint.jpeg',
      label: 'Datasprint',
      objectPosition: '50% 42%',
    },
    {
      id: 'sih-26',
      src: "/gallery/SIH%2026'.jpeg",
      label: "SIH 26'",
      objectPosition: '50% 48%',
    },
    {
      id: 'websphere',
      src: '/gallery/websphere.jpeg',
      label: 'websphere',
      objectPosition: '50% 38%',
    },
    {
      id: 'sih-25',
      src: "/gallery/SIH%2025'.jpg",
      label: "SIH 25'",
      objectPosition: '50% 52%',
    },
    {
      id: 'vibrance-25',
      src: "/gallery/vibrance%2025'.jpeg",
      label: "vibrance 25'",
      objectPosition: '50% 48%',
    },
    {
      id: 'v-vortex',
      src: '/gallery/v-vortex.jpeg',
      label: 'v-vortex',
      objectPosition: '50% 66%',
    },
  ] satisfies GalleryItem[],
} as const;
