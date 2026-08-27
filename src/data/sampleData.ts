import { 
  ExtractedResumeData, 
  JobRole, 
  LearningResource, 
  GamificationState,
  SkillGapAnalysisResult
} from '../types';
import { generateTenPointAgentReport } from '../utils/resumeParser';

export const TARGET_JOB_ROLES: JobRole[] = [
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'Software Engineering',
    description: 'Builds responsive frontends and resilient scalable backends, architecting database schemas and cloud deployments.',
    avgSalary: '$112,000 / yr',
    demandTrend: 'Very High',
    icon3dType: 'layers',
    requiredSkills: [
      { name: 'JavaScript', category: 'Programming', importance: 'critical', requiredLevel: 85, description: 'Core language for web & modern Node.js backends' },
      { name: 'TypeScript', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'Static typing for scalable enterprise applications' },
      { name: 'React', category: 'Web Development', importance: 'critical', requiredLevel: 85, description: 'Component architecture, hooks, state management' },
      { name: 'Node.js', category: 'Web Development', importance: 'critical', requiredLevel: 80, description: 'Asynchronous event-driven server runtime' },
      { name: 'Python', category: 'Programming', importance: 'medium', requiredLevel: 70, description: 'Scripting, data manipulation and microservices' },
      { name: 'SQL', category: 'Databases', importance: 'high', requiredLevel: 75, description: 'Relational data modeling, queries, indexing' },
      { name: 'Docker', category: 'Tools', importance: 'high', requiredLevel: 70, description: 'Containerization of applications and services' },
      { name: 'AWS', category: 'Cloud', importance: 'high', requiredLevel: 70, description: 'Cloud deployment, S3, EC2, Lambda, IAM' },
      { name: 'Git', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Version control, branching workflows, PRs' },
      { name: 'REST APIs', category: 'Web Development', importance: 'critical', requiredLevel: 85, description: 'API architecture, authentication, HTTP status standards' },
      { name: 'Data Structures', category: 'Programming', importance: 'high', requiredLevel: 75, description: 'Algorithmic efficiency, Big-O analysis' },
      { name: 'Communication', category: 'Soft Skills', importance: 'medium', requiredLevel: 80, description: 'Cross-functional collaboration and documentation' }
    ]
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    category: 'Artificial Intelligence',
    description: 'Designs, trains, and operationalizes machine learning and deep learning neural models at enterprise scale.',
    avgSalary: '$138,000 / yr',
    demandTrend: 'Very High',
    icon3dType: 'brain',
    requiredSkills: [
      { name: 'Python', category: 'Programming', importance: 'critical', requiredLevel: 90, description: 'Standard AI programming language, NumPy, Pandas' },
      { name: 'Machine Learning', category: 'AI/ML', importance: 'critical', requiredLevel: 85, description: 'Supervised/unsupervised algorithms, evaluation metrics' },
      { name: 'TensorFlow', category: 'AI/ML', importance: 'critical', requiredLevel: 80, description: 'Deep learning frameworks, neural architectures' },
      { name: 'PyTorch', category: 'AI/ML', importance: 'high', requiredLevel: 80, description: 'Modern dynamic deep learning framework' },
      { name: 'SQL', category: 'Databases', importance: 'high', requiredLevel: 75, description: 'Data extraction, feature store querying' },
      { name: 'MLOps', category: 'AI/ML', importance: 'critical', requiredLevel: 75, description: 'Model registry, pipelines, monitoring, CI/CD for AI' },
      { name: 'Data Structures', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'Optimization and algorithmic thinking' },
      { name: 'Docker', category: 'Tools', importance: 'medium', requiredLevel: 70, description: 'Model containerization and serving' },
      { name: 'Cloud', category: 'Cloud', importance: 'high', requiredLevel: 75, description: 'Vertex AI, AWS SageMaker, GCP compute' },
      { name: 'Git', category: 'Tools', importance: 'high', requiredLevel: 80, description: 'Experiment versioning and collaboration' }
    ]
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    category: 'Software Engineering',
    description: 'Constructs reliable, maintainable software systems and enterprise logic across diverse technical stacks.',
    avgSalary: '$108,000 / yr',
    demandTrend: 'High',
    icon3dType: 'code',
    requiredSkills: [
      { name: 'Python', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'Object-oriented programming and scripting' },
      { name: 'Java', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'JVM architecture and enterprise patterns' },
      { name: 'Data Structures', category: 'Programming', importance: 'critical', requiredLevel: 85, description: 'Trees, graphs, dynamic programming' },
      { name: 'SQL', category: 'Databases', importance: 'high', requiredLevel: 75, description: 'Database design and relational queries' },
      { name: 'Git', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Git workflows and code reviews' },
      { name: 'REST APIs', category: 'Web Development', importance: 'high', requiredLevel: 80, description: 'Web services and API integration' },
      { name: 'Problem Solving', category: 'Soft Skills', importance: 'critical', requiredLevel: 85, description: 'Root cause analysis and debugging' }
    ]
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    category: 'Web & Mobile',
    description: 'Crafts intuitive, performant, pixel-perfect user interfaces and interactive web applications.',
    avgSalary: '$104,000 / yr',
    demandTrend: 'High',
    icon3dType: 'layout',
    requiredSkills: [
      { name: 'JavaScript', category: 'Programming', importance: 'critical', requiredLevel: 90, description: 'Modern ES6+, closures, async/await' },
      { name: 'TypeScript', category: 'Programming', importance: 'high', requiredLevel: 85, description: 'Strict typing and component interfaces' },
      { name: 'React', category: 'Web Development', importance: 'critical', requiredLevel: 90, description: 'Modern React, hooks, state machines' },
      { name: 'Tailwind CSS', category: 'Web Development', importance: 'high', requiredLevel: 85, description: 'Utility-first modern styling' },
      { name: 'HTML/CSS', category: 'Web Development', importance: 'critical', requiredLevel: 90, description: 'Semantic markup, flexbox, grid, animations' },
      { name: 'Web Performance', category: 'Web Development', importance: 'high', requiredLevel: 75, description: 'Lighthouse, bundle optimization, Web Vitals' },
      { name: 'Git', category: 'Tools', importance: 'high', requiredLevel: 80, description: 'Version control' }
    ]
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    category: 'Software Engineering',
    description: 'Engineers robust API services, database transactions, background workers, and microservice meshes.',
    avgSalary: '$115,000 / yr',
    demandTrend: 'High',
    icon3dType: 'server',
    requiredSkills: [
      { name: 'Node.js', category: 'Web Development', importance: 'critical', requiredLevel: 85, description: 'Express, NestJS, event loop mechanics' },
      { name: 'Python', category: 'Programming', importance: 'high', requiredLevel: 80, description: 'FastAPI, Django, backend scripting' },
      { name: 'SQL', category: 'Databases', importance: 'critical', requiredLevel: 85, description: 'PostgreSQL, query optimization, indexing' },
      { name: 'MongoDB', category: 'Databases', importance: 'medium', requiredLevel: 70, description: 'NoSQL document databases' },
      { name: 'Redis', category: 'Databases', importance: 'high', requiredLevel: 75, description: 'In-memory caching and message pub/sub' },
      { name: 'Docker', category: 'Tools', importance: 'high', requiredLevel: 75, description: 'Containerized backend deployment' },
      { name: 'AWS', category: 'Cloud', importance: 'high', requiredLevel: 75, description: 'Cloud compute, RDS, IAM, serverless' }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data & Analytics',
    description: 'Extracts strategic business insights and builds predictive statistical models from complex datasets.',
    avgSalary: '$126,000 / yr',
    demandTrend: 'Very High',
    icon3dType: 'chart',
    requiredSkills: [
      { name: 'Python', category: 'Programming', importance: 'critical', requiredLevel: 90, description: 'NumPy, Pandas, Scikit-learn, SciPy' },
      { name: 'SQL', category: 'Databases', importance: 'critical', requiredLevel: 85, description: 'Complex aggregations, window functions' },
      { name: 'Machine Learning', category: 'AI/ML', importance: 'critical', requiredLevel: 85, description: 'Classification, regression, clustering' },
      { name: 'Statistics', category: 'AI/ML', importance: 'critical', requiredLevel: 85, description: 'Hypothesis testing, probability, distributions' },
      { name: 'Data Visualization', category: 'Tools', importance: 'high', requiredLevel: 80, description: 'Matplotlib, Seaborn, Tableau' },
      { name: 'Big Data', category: 'Cloud', importance: 'medium', requiredLevel: 65, description: 'PySpark, Hadoop, BigQuery' }
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data & Analytics',
    description: 'Transforms raw numbers into actionable dashboards, KPIs, and executive business intelligence reports.',
    avgSalary: '$88,000 / yr',
    demandTrend: 'High',
    icon3dType: 'pie',
    requiredSkills: [
      { name: 'SQL', category: 'Databases', importance: 'critical', requiredLevel: 90, description: 'Window functions, joins, data extraction' },
      { name: 'Python', category: 'Programming', importance: 'high', requiredLevel: 75, description: 'Data cleaning, Pandas, automation' },
      { name: 'Excel', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Pivot tables, VLOOKUP/XLOOKUP, macros' },
      { name: 'Data Visualization', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'PowerBI, Tableau, executive dashboards' },
      { name: 'Communication', category: 'Soft Skills', importance: 'critical', requiredLevel: 85, description: 'Storytelling with data to stakeholders' }
    ]
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Infrastructure',
    description: 'Deploys and maintains high-availability cloud infrastructure, security policies, and automated pipelines.',
    avgSalary: '$124,000 / yr',
    demandTrend: 'Very High',
    icon3dType: 'cloud',
    requiredSkills: [
      { name: 'AWS', category: 'Cloud', importance: 'critical', requiredLevel: 85, description: 'VPC, EC2, S3, IAM, CloudFront, Lambda' },
      { name: 'Docker', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Microservice containerization' },
      { name: 'Kubernetes', category: 'Cloud', importance: 'critical', requiredLevel: 80, description: 'Container orchestration, pods, deployments' },
      { name: 'Terraform', category: 'Cloud', importance: 'high', requiredLevel: 75, description: 'Infrastructure as Code (IaC)' },
      { name: 'Linux', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Bash scripting, system admin, permissions' },
      { name: 'Python', category: 'Programming', importance: 'medium', requiredLevel: 70, description: 'Cloud automation scripts and serverless' },
      { name: 'CI/CD', category: 'Tools', importance: 'high', requiredLevel: 80, description: 'GitHub Actions, automated deployment pipelines' }
    ]
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Security',
    description: 'Protects enterprise networks, detects vulnerabilities, monitors threat surfaces, and ensures compliance.',
    avgSalary: '$116,000 / yr',
    demandTrend: 'Very High',
    icon3dType: 'shield',
    requiredSkills: [
      { name: 'Network Security', category: 'Other', importance: 'critical', requiredLevel: 85, description: 'TCP/IP, Firewalls, VPN, Wireshark' },
      { name: 'Linux', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Command line, system logs, hardening' },
      { name: 'Python', category: 'Programming', importance: 'high', requiredLevel: 75, description: 'Security scripting and automation' },
      { name: 'Threat Detection', category: 'Other', importance: 'critical', requiredLevel: 80, description: 'SIEM tools, Splunk, anomaly detection' },
      { name: 'Vulnerability Assessment', category: 'Other', importance: 'high', requiredLevel: 80, description: 'OWASP Top 10, penetration testing basics' }
    ]
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    category: 'Infrastructure',
    description: 'Bridges software development and operations through automated CI/CD pipelines, IaC, and observability.',
    avgSalary: '$128,000 / yr',
    demandTrend: 'Very High',
    icon3dType: 'refresh',
    requiredSkills: [
      { name: 'Docker', category: 'Tools', importance: 'critical', requiredLevel: 90, description: 'Optimized Dockerfiles and multi-stage builds' },
      { name: 'Kubernetes', category: 'Cloud', importance: 'critical', requiredLevel: 85, description: 'Cluster configuration, Helm charts, ingress' },
      { name: 'CI/CD', category: 'Tools', importance: 'critical', requiredLevel: 90, description: 'GitHub Actions, GitLab CI, automated testing' },
      { name: 'AWS', category: 'Cloud', importance: 'critical', requiredLevel: 85, description: 'Cloud architecture and scalable provisioning' },
      { name: 'Terraform', category: 'Cloud', importance: 'high', requiredLevel: 80, description: 'Declarative cloud infrastructure management' },
      { name: 'Linux', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Shell automation, daemon monitoring' }
    ]
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    category: 'Design & Product',
    description: 'Transforms user needs into intuitive wireframes, interactive design systems, and delightful digital products.',
    avgSalary: '$98,000 / yr',
    demandTrend: 'High',
    icon3dType: 'pen',
    requiredSkills: [
      { name: 'Figma', category: 'Tools', importance: 'critical', requiredLevel: 90, description: 'Design systems, auto-layout, interactive prototypes' },
      { name: 'User Research', category: 'Soft Skills', importance: 'critical', requiredLevel: 85, description: 'Usability testing, user personas, journey mapping' },
      { name: 'Wireframing', category: 'Tools', importance: 'high', requiredLevel: 85, description: 'Low & high-fidelity information architecture' },
      { name: 'Design Systems', category: 'Tools', importance: 'critical', requiredLevel: 85, description: 'Component libraries, design tokens, WCAG AA' },
      { name: 'HTML/CSS Basics', category: 'Web Development', importance: 'medium', requiredLevel: 60, description: 'Understanding developer feasibility' }
    ]
  }
];

export const DEMO_ARUN_KUMAR_RESUME: ExtractedResumeData = {
  personalInfo: {
    name: 'Arun Kumar',
    email: 'arun.kumar.dev@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/arun-kumar-dev',
    github: 'github.com/arunkumar-tech',
    portfolio: 'arunkumar.dev',
    summary: 'Proactive Computer Science graduate passionate about building responsive web applications and data-driven systems. Strong foundation in JavaScript, React, Python, and SQL with hands-on project experience in full-stack web development and API integration.'
  },
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'University of California, Berkeley',
      graduationYear: '2025',
      gpa: '3.82 / 4.0',
      honors: "Dean's Honor List (3 Consecutive Semesters)"
    }
  ],
  skills: [
    {
      id: 'skill-python',
      name: 'Python',
      category: 'Programming',
      userLevel: 85,
      requiredLevel: 70,
      status: 'strong',
      importance: 'medium',
      gap: 'none',
      learningTimeWeeks: 0,
      description: 'Used extensively for backend scripting, algorithms, and data analysis projects.',
      verifiedInResume: true
    },
    {
      id: 'skill-js',
      name: 'JavaScript',
      category: 'Programming',
      userLevel: 85,
      requiredLevel: 85,
      status: 'strong',
      importance: 'critical',
      gap: 'none',
      learningTimeWeeks: 0,
      description: 'ES6+ syntax, asynchronous programming, DOM manipulation, and modern web apps.',
      verifiedInResume: true
    },
    {
      id: 'skill-react',
      name: 'React',
      category: 'Web Development',
      userLevel: 80,
      requiredLevel: 85,
      status: 'partial',
      importance: 'critical',
      gap: 'low',
      learningTimeWeeks: 2,
      description: 'Built interactive single-page applications with React Hooks, Context API, and state flows.',
      verifiedInResume: true
    },
    {
      id: 'skill-sql',
      name: 'SQL',
      category: 'Databases',
      userLevel: 70,
      requiredLevel: 75,
      status: 'partial',
      importance: 'high',
      gap: 'low',
      learningTimeWeeks: 2,
      description: 'Designed relational schemas and wrote queries in PostgreSQL and SQLite.',
      verifiedInResume: true
    },
    {
      id: 'skill-git',
      name: 'Git',
      category: 'Tools',
      userLevel: 85,
      requiredLevel: 85,
      status: 'strong',
      importance: 'critical',
      gap: 'none',
      learningTimeWeeks: 0,
      description: 'Proficient with Git branching, pull requests, merging, and GitHub collaborative workflows.',
      verifiedInResume: true
    },
    {
      id: 'skill-ds',
      name: 'Data Structures',
      category: 'Programming',
      userLevel: 75,
      requiredLevel: 75,
      status: 'strong',
      importance: 'high',
      gap: 'none',
      learningTimeWeeks: 0,
      description: 'Solid understanding of arrays, linked lists, trees, graphs, sorting, and Big-O notation.',
      verifiedInResume: true
    },
    {
      id: 'skill-comm',
      name: 'Communication',
      category: 'Soft Skills',
      userLevel: 80,
      requiredLevel: 80,
      status: 'strong',
      importance: 'medium',
      gap: 'none',
      learningTimeWeeks: 0,
      description: 'Collaborated in agile university hackathon teams and presented technical designs.',
      verifiedInResume: true
    },
    {
      id: 'skill-rest',
      name: 'REST APIs',
      category: 'Web Development',
      userLevel: 65,
      requiredLevel: 85,
      status: 'partial',
      importance: 'critical',
      gap: 'medium',
      learningTimeWeeks: 3,
      description: 'Consumed third-party APIs and built basic JSON endpoints.',
      verifiedInResume: true
    },
    {
      id: 'skill-typescript',
      name: 'TypeScript',
      category: 'Programming',
      userLevel: 0,
      requiredLevel: 80,
      status: 'missing',
      importance: 'high',
      gap: 'high',
      learningTimeWeeks: 4,
      description: 'Not detected in resume. Required for type-safe frontend and backend enterprise systems.',
      verifiedInResume: false
    },
    {
      id: 'skill-node',
      name: 'Node.js',
      category: 'Web Development',
      userLevel: 0,
      requiredLevel: 80,
      status: 'missing',
      importance: 'critical',
      gap: 'high',
      learningTimeWeeks: 4,
      description: 'Not detected in resume. Critical for server-side full stack development.',
      verifiedInResume: false
    },
    {
      id: 'skill-docker',
      name: 'Docker',
      category: 'Tools',
      userLevel: 0,
      requiredLevel: 70,
      status: 'missing',
      importance: 'high',
      gap: 'high',
      learningTimeWeeks: 3,
      description: 'Not detected in resume. Essential for containerized microservices and reproducible builds.',
      verifiedInResume: false
    },
    {
      id: 'skill-aws',
      name: 'AWS',
      category: 'Cloud',
      userLevel: 0,
      requiredLevel: 70,
      status: 'missing',
      importance: 'high',
      gap: 'high',
      learningTimeWeeks: 4,
      description: 'Not detected in resume. Crucial for modern cloud deployment and hosting architecture.',
      verifiedInResume: false
    }
  ],
  experience: [
    {
      id: 'exp-1',
      title: 'Frontend Engineering Intern',
      company: 'Nexus Web Labs',
      location: 'San Francisco, CA',
      startDate: 'Jun 2024',
      endDate: 'Aug 2024',
      type: 'internship',
      description: [
        'Developed 8+ responsive React components for customer analytics dashboard serving 12,000+ monthly active users.',
        'Improved client-side load time by 32% through memoization, lazy loading, and asset bundle minification.',
        'Partnered with backend engineers to integrate RESTful API endpoints and WebSocket telemetry.'
      ],
      skillsUsed: ['JavaScript', 'React', 'HTML/CSS', 'Git', 'REST APIs']
    },
    {
      id: 'exp-2',
      title: 'Full Stack Capstone Project: CampusConnect',
      company: 'UC Berkeley Capstone',
      location: 'Berkeley, CA',
      startDate: 'Jan 2024',
      endDate: 'May 2024',
      type: 'project',
      description: [
        'Architected a peer study marketplace using React frontend, Python Flask backend, and PostgreSQL database.',
        'Implemented session authentication, course filtering, and real-time room booking system.',
        'Containerized local development setup and maintained 90%+ unit test coverage.'
      ],
      skillsUsed: ['Python', 'JavaScript', 'React', 'SQL', 'Git']
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      issueDate: 'May 2024'
    },
    {
      id: 'cert-2',
      name: 'Python for Everybody Specialization',
      issuer: 'University of Michigan',
      issueDate: 'Dec 2023'
    }
  ],
  uploadedFileName: 'Arun_Kumar_Resume_2025.pdf',
  fileSize: '428 KB',
  uploadedAt: 'Today'
};

export const INITIAL_GAMIFICATION_STATE: GamificationState = {
  level: 7,
  levelName: 'Skill Explorer',
  xp: 7240,
  nextLevelXp: 10000,
  streakDays: 4,
  achievements: [
    {
      id: 'ach-1',
      title: 'Resume Ready',
      icon: 'file-check',
      description: 'Successfully uploaded and analyzed your professional resume with AI',
      unlocked: true,
      unlockedAt: '2 days ago',
      xpReward: 500
    },
    {
      id: 'ach-2',
      title: 'Python Master',
      icon: 'terminal',
      description: 'Validated advanced Python competency (85%+ score)',
      unlocked: true,
      unlockedAt: 'Yesterday',
      xpReward: 750
    },
    {
      id: 'ach-3',
      title: 'Skill Galaxy Navigator',
      icon: 'orbit',
      description: 'Explored the interactive 3D skill galaxy and inspected 5+ nodes',
      unlocked: true,
      unlockedAt: 'Today',
      xpReward: 600
    },
    {
      id: 'ach-4',
      title: 'Project Builder',
      icon: 'rocket',
      description: 'Unlocked tailored portfolio projects to target high-priority skill gaps',
      unlocked: true,
      unlockedAt: 'Today',
      xpReward: 1000
    },
    {
      id: 'ach-5',
      title: 'Interview Ready',
      icon: 'target',
      description: 'Reached 70%+ Job Readiness for your target role',
      unlocked: true,
      unlockedAt: 'Today',
      xpReward: 1500
    },
    {
      id: 'ach-6',
      title: 'Career Explorer',
      icon: 'trophy',
      description: 'Compared compatibility across 5+ cutting-edge tech industry pathways',
      unlocked: false,
      xpReward: 1200
    }
  ]
};

export const CURATED_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'res-node-1',
    name: 'Node.js & Express - Complete Backend Architecture',
    skill: 'Node.js',
    difficulty: 'Intermediate',
    duration: '18 hours',
    type: 'Course',
    provider: 'freeCodeCamp / OpenSource',
    rating: 4.9,
    description: 'Master asynchronous event loop, Express routing, middleware, JWT auth, and REST API best practices.',
    link: 'https://www.freecodecamp.org/news/free-nodejs-course/',
    isFree: true
  },
  {
    id: 'res-ts-1',
    name: 'TypeScript Handbook & Interactive Deep Dive',
    skill: 'TypeScript',
    difficulty: 'Intermediate',
    duration: '12 hours',
    type: 'Documentation',
    provider: 'Official TypeScript Docs',
    rating: 4.9,
    description: 'Official deep dive into Generics, Utility Types, Discriminated Unions, and React typing patterns.',
    link: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    isFree: true
  },
  {
    id: 'res-docker-1',
    name: 'Docker for Developers: From Zero to Containerized Microservices',
    skill: 'Docker',
    difficulty: 'Beginner',
    duration: '8 hours',
    type: 'Tutorial',
    provider: 'Docker Official Learning',
    rating: 4.8,
    description: 'Learn Dockerfiles, multi-stage builds, Docker Compose, volume mounts, and network bridges.',
    link: 'https://docs.docker.com/get-started/',
    isFree: true
  },
  {
    id: 'res-aws-1',
    name: 'AWS Cloud Practitioner & Serverless Architecture Path',
    skill: 'AWS',
    difficulty: 'Intermediate',
    duration: '22 hours',
    type: 'Course',
    provider: 'AWS Skill Builder',
    rating: 4.8,
    description: 'Hands-on guided labs deploying S3, EC2, Lambda serverless, IAM roles, and CloudWatch metrics.',
    link: 'https://explore.skillbuilder.aws/',
    isFree: true
  },
  {
    id: 'res-tf-1',
    name: 'TensorFlow: Deep Learning & Neural Networks',
    skill: 'TensorFlow',
    difficulty: 'Intermediate',
    duration: '25 hours',
    type: 'Course',
    provider: 'DeepLearning.AI / Coursera',
    rating: 4.9,
    description: 'Build CNNs, RNNs, and custom neural layers with Keras and TensorFlow 2.x.',
    link: 'https://www.deeplearning.ai/courses/deep-learning-specialization/',
    isFree: false
  },
  {
    id: 'res-react-1',
    name: 'Epic React State Management & Advanced Patterns',
    skill: 'React',
    difficulty: 'Advanced',
    duration: '14 hours',
    type: 'Practice',
    provider: 'React.dev Official Guides',
    rating: 4.9,
    description: 'Deep dive into useTransition, custom hooks, Suspense, and performance profiling.',
    link: 'https://react.dev/learn',
    isFree: true
  },
  {
    id: 'res-sql-1',
    name: 'SQL Performance Explained & Complex Query Optimization',
    skill: 'SQL',
    difficulty: 'Intermediate',
    duration: '10 hours',
    type: 'Course',
    provider: 'PostgreSQL Mastery',
    rating: 4.8,
    description: 'Master B-tree indexes, execution plans (EXPLAIN ANALYZE), window functions, and CTEs.',
    link: 'https://mode.com/sql-tutorial/',
    isFree: true
  }
];

export function computeSkillGapAnalysis(resume: ExtractedResumeData, targetRole: JobRole): SkillGapAnalysisResult {
  const safeResume = resume || DEMO_ARUN_KUMAR_RESUME;
  const safeTargetRole = targetRole || TARGET_JOB_ROLES[0];
  const roleSkills = Array.isArray(safeTargetRole.requiredSkills) ? safeTargetRole.requiredSkills : [];
  const resumeSkills = Array.isArray(safeResume.skills) ? safeResume.skills : [];
  const resumeSkillsMap = new Map<string, { userLevel: number; verified: boolean }>();

  resumeSkills.forEach(s => {
    if (s && s.name) {
      resumeSkillsMap.set(s.name.toLowerCase(), { userLevel: s.userLevel || 0, verified: !!s.verifiedInResume });
    }
  });

  const strongSkills: any[] = [];
  const partialSkills: any[] = [];
  const missingSkills: any[] = [];

  let totalWeightedScore = 0;
  let maxPossibleScore = 0;

  roleSkills.forEach((req, idx) => {
    const weight = req.importance === 'critical' ? 3 : req.importance === 'high' ? 2 : 1;
    maxPossibleScore += req.requiredLevel * weight;

    const found = resumeSkillsMap.get(req.name.toLowerCase());
    const userLevel = found ? found.userLevel : 0;
    const verified = found ? found.verified : false;

    totalWeightedScore += Math.min(userLevel, req.requiredLevel) * weight;

    const diff = req.requiredLevel - userLevel;
    let status: 'strong' | 'partial' | 'missing' = 'missing';
    let gap: 'none' | 'low' | 'medium' | 'high' = 'high';
    let learningTimeWeeks = 4;

    if (userLevel >= req.requiredLevel - 5) {
      status = 'strong';
      gap = 'none';
      learningTimeWeeks = 0;
    } else if (userLevel >= 35) {
      status = 'partial';
      gap = diff > 30 ? 'medium' : 'low';
      learningTimeWeeks = Math.ceil(diff / 15);
    } else {
      status = 'missing';
      gap = 'high';
      learningTimeWeeks = req.importance === 'critical' ? 4 : 3;
    }

    const item = {
      id: `skill-gap-${idx}-${req.name.toLowerCase()}`,
      name: req.name,
      category: req.category,
      userLevel,
      requiredLevel: req.requiredLevel,
      status,
      importance: req.importance,
      gap,
      learningTimeWeeks,
      description: req.description,
      verifiedInResume: verified
    };

    if (status === 'strong') strongSkills.push(item);
    else if (status === 'partial') partialSkills.push(item);
    else missingSkills.push(item);
  });

  const rawReadiness = maxPossibleScore > 0 ? Math.round((totalWeightedScore / maxPossibleScore) * 100) : 74;
  const jobReadinessScore = Math.max(15, Math.min(98, rawReadiness));

  // Career matches calculation
  const careerMatches = TARGET_JOB_ROLES.map(role => {
    let scoreAcc = 0;
    let countAcc = 0;
    let strong = 0;
    let partial = 0;
    let missing = 0;
    const missingNames: string[] = [];
    const strengthNames: string[] = [];

    const roleReqSkills = Array.isArray(role.requiredSkills) ? role.requiredSkills : [];
    roleReqSkills.forEach(rs => {
      if (!rs || !rs.name) return;
      countAcc++;
      const userEntry = resumeSkillsMap.get(rs.name.toLowerCase());
      const uLvl = userEntry ? userEntry.userLevel : 0;
      scoreAcc += (uLvl / (rs.requiredLevel || 70));
      if (uLvl >= (rs.requiredLevel || 70) - 10) {
        strong++;
        strengthNames.push(rs.name);
      } else if (uLvl > 30) {
        partial++;
      } else {
        missing++;
        missingNames.push(rs.name);
      }
    });

    const matchPct = Math.min(95, Math.max(25, Math.round((scoreAcc / countAcc) * 100)));

    return {
      roleId: role.id,
      title: role.title,
      category: role.category,
      matchScore: matchPct,
      strongSkillsCount: strong,
      partialSkillsCount: partial,
      missingSkillsCount: missing,
      avgSalary: role.avgSalary,
      demandTrend: role.demandTrend,
      topMissingSkills: missingNames.slice(0, 4),
      keyStrengths: strengthNames.slice(0, 3),
      description: role.description
    };
  }).sort((a, b) => b.matchScore - a.matchScore);

  // Personalized Roadmap
  const missingAndPartial = [...missingSkills, ...partialSkills];
  const highPriority = missingAndPartial.filter(s => s.importance === 'critical');
  const medPriority = missingAndPartial.filter(s => s.importance === 'high' || s.importance === 'medium');

  const roadmap: any[] = [
    {
      phaseNumber: 1,
      title: 'Foundations & Tooling',
      subtitle: 'Close core syntactical and version control gaps',
      durationWeeks: 2,
      objective: 'Fortify programming fundamentals and modern language features.',
      checkpoints: [
        {
          id: 'cp-1-1',
          skill: highPriority[0]?.name || 'TypeScript',
          title: `Master ${highPriority[0]?.name || 'TypeScript'} Essentials`,
          resourceName: 'Interactive Handbook & Type Systems',
          resourceType: 'Documentation',
          estimatedHours: 12,
          difficulty: 'Beginner',
          completed: false,
          url: 'https://www.typescriptlang.org/docs/',
          description: 'Type annotations, interfaces, union types, and error prevention in modern production code.',
          keyTopics: ['Static Typing', 'Interfaces & Types', 'Type Inference', 'Generics']
        },
        {
          id: 'cp-1-2',
          skill: 'Data Structures',
          title: 'Algorithmic Problem Solving & Big-O',
          resourceName: 'LeetCode & Algorithm Visualizer',
          resourceType: 'Practice',
          estimatedHours: 10,
          difficulty: 'Intermediate',
          completed: true,
          url: 'https://leetcode.com',
          description: 'Hash maps, two-pointer arrays, tree traversals, and asymptotic time complexity.',
          keyTopics: ['Time Complexity', 'Hash Tables', 'Binary Search', 'Sliding Window']
        }
      ]
    },
    {
      phaseNumber: 2,
      title: 'Core Architecture & APIs',
      subtitle: 'Build robust backend services and data pipelines',
      durationWeeks: 4,
      objective: 'Implement server runtimes, RESTful contracts, and database indexing.',
      checkpoints: [
        {
          id: 'cp-2-1',
          skill: highPriority[1]?.name || 'Node.js',
          title: `Architect REST APIs with ${highPriority[1]?.name || 'Node.js'} & Express`,
          resourceName: 'Full-Stack Backend Masterclass',
          resourceType: 'Course',
          estimatedHours: 18,
          difficulty: 'Intermediate',
          completed: false,
          url: 'https://www.freecodecamp.org',
          description: 'Design modular controllers, async error handlers, JWT authentication, and rate limiting.',
          keyTopics: ['Express Middleware', 'JWT Tokens', 'Async Await', 'Validation Schemas']
        },
        {
          id: 'cp-2-2',
          skill: 'SQL',
          title: 'Advanced SQL Querying & PostgreSQL Transactions',
          resourceName: 'PostgreSQL Performance Hub',
          resourceType: 'Tutorial',
          estimatedHours: 12,
          difficulty: 'Intermediate',
          completed: false,
          url: 'https://mode.com/sql-tutorial/',
          description: 'Multi-table JOINs, indexing strategies, ACID transactions, and query plan profiling.',
          keyTopics: ['EXPLAIN ANALYZE', 'B-Tree Indexes', 'Foreign Keys', 'Window Functions']
        }
      ]
    },
    {
      phaseNumber: 3,
      title: 'Cloud, Containerization & DevOps',
      subtitle: 'Scale applications with Docker and Cloud hosting',
      durationWeeks: 6,
      objective: 'Package services into containers and configure automated cloud deployments.',
      checkpoints: [
        {
          id: 'cp-3-1',
          skill: medPriority[0]?.name || 'Docker',
          title: `Containerize Applications with ${medPriority[0]?.name || 'Docker'}`,
          resourceName: 'Docker for Engineers Guide',
          resourceType: 'Project',
          estimatedHours: 14,
          difficulty: 'Intermediate',
          completed: false,
          url: 'https://docs.docker.com/get-started/',
          description: 'Write multi-stage Dockerfiles, configure Docker Compose networks, and minimize image sizes.',
          keyTopics: ['Multi-Stage Builds', 'Docker Compose', 'Volume Mounts', 'Container Networking']
        },
        {
          id: 'cp-3-2',
          skill: medPriority[1]?.name || 'AWS',
          title: `Deploy to ${medPriority[1]?.name || 'AWS'} Cloud Infrastructure`,
          resourceName: 'AWS Cloud Practitioner Architecture',
          resourceType: 'Certification',
          estimatedHours: 20,
          difficulty: 'Advanced',
          completed: false,
          url: 'https://explore.skillbuilder.aws/',
          description: 'Deploy web tiers to AWS EC2/ECS, host static assets on S3/CloudFront, and secure with IAM.',
          keyTopics: ['S3 Buckets', 'ECS Containers', 'IAM Security', 'CloudFront CDN']
        }
      ]
    },
    {
      phaseNumber: 4,
      title: 'Portfolio & Interview Readiness',
      subtitle: 'Showcase capstone projects and ace technical interviews',
      durationWeeks: 2,
      objective: 'Polish resume metrics, publish GitHub capstones, and prepare for live coding.',
      checkpoints: [
        {
          id: 'cp-4-1',
          skill: 'Portfolio Project',
          title: 'Publish End-to-End Cloud Full-Stack Application',
          resourceName: 'Production Capstone Architecture Guide',
          resourceType: 'Project',
          estimatedHours: 24,
          difficulty: 'Advanced',
          completed: false,
          url: 'https://github.com',
          description: 'Deploy a full-featured web app with CI/CD, live demo link, and comprehensive README documentation.',
          keyTopics: ['CI/CD Actions', 'Live URL', 'Architecture Diagram', 'API Docs']
        },
        {
          id: 'cp-4-2',
          skill: 'Interview Prep',
          title: 'System Design & Behavioral Mock Interviews',
          resourceName: 'Tech Interview Handbook',
          resourceType: 'Practice',
          estimatedHours: 12,
          difficulty: 'Intermediate',
          completed: false,
          url: 'https://www.techinterviewhandbook.org/',
          description: 'Master the STAR method for behavioral stories and tackle full-stack architectural questions.',
          keyTopics: ['STAR Method', 'System Design', 'Live Coding', 'Salary Negotiation']
        }
      ]
    }
  ];

  // Resume Improvement Report
  const resumeReport = {
    overallScore: 81,
    atsScore: 84,
    categoryScores: {
      ats: 84,
      skills: 76,
      experience: 85,
      projects: 88,
      education: 92,
      keywords: 68
    },
    suggestions: [
      {
        id: 'sug-1',
        category: 'Keywords' as const,
        priority: 'critical' as const,
        title: 'Inject Missing Role-Targeted Keywords',
        advice: `Your resume misses critical keywords for '${targetRole.title}': ${missingSkills.slice(0, 3).map(s => s.name).join(', ')}. Automated ATS parsers will filter out resumes lacking these exact skill terms.`,
        beforeExample: 'Worked on web applications and database systems.',
        afterExample: `Engineered scalable full-stack applications using React, Node.js, and TypeScript, interfacing with PostgreSQL via optimized SQL queries.`
      },
      {
        id: 'sug-2',
        category: 'Experience' as const,
        priority: 'high' as const,
        title: 'Quantify Impact with Numbers & Metrics',
        advice: 'Transform passive responsibility descriptions into active, metric-backed impact statements (e.g. % speedup, user count, latency reduction).',
        beforeExample: 'Helped improve page speed of the dashboard.',
        afterExample: 'Optimized React rendering cycles and asset bundles, reducing Largest Contentful Paint (LCP) by 32% for 12,000+ monthly users.'
      },
      {
        id: 'sug-3',
        category: 'ATS' as const,
        priority: 'medium' as const,
        title: 'Standardize Technical Skills Section Layout',
        advice: 'Group technical competencies into clear bold categories (Languages, Frameworks, Cloud/DevOps, Databases) so standard ATS parsers categorize them without indexing errors.'
      }
    ],
    missingKeywords: missingSkills.map(s => s.name),
    strongKeywordsFound: strongSkills.map(s => s.name),
    summaryFeedback: `Arun's resume demonstrates solid foundational frontend and computer science competencies with a strong 3.82 GPA. To reach competitive standing for ${targetRole.title}, add targeted keywords (e.g. ${missingSkills.slice(0, 3).map(s => s.name).join(', ')}) and emphasize full-stack cloud deployment metrics.`
  };

  // Project recommendations tailored to missing skills
  const projectRecommendations = [
    {
      id: 'proj-1',
      title: 'Cloud-Native Task & Telemetry Mesh',
      missingSkillTargeted: 'Node.js & Docker',
      difficulty: 'Intermediate' as const,
      estimatedHours: 20,
      description: 'Build a high-throughput microservice backend with Node.js, containerized with multi-stage Dockerfiles and Redis caching.',
      skillsDeveloped: ['Node.js', 'Docker', 'TypeScript', 'Redis', 'REST APIs'],
      architectureSteps: [
        'Initialize TypeScript Express server with strict schema validation (Zod)',
        'Containerize using multi-stage Docker builds for minimal production image size',
        'Implement Redis pub/sub queue for asynchronous email notification workers',
        'Deploy with Docker Compose locally and verify resource limits'
      ],
      keyFeatures: ['Containerized microservices', 'JWT Authentication', 'Redis Cache', 'Swagger Documentation'],
      githubGuideUrl: 'https://github.com'
    },
    {
      id: 'proj-2',
      title: 'AI Resume Keyword Optimizer & Serverless Analyzer',
      missingSkillTargeted: 'AWS & TypeScript',
      difficulty: 'Advanced' as const,
      estimatedHours: 28,
      description: 'An automated resume parsing microservice built with TypeScript and deployed on AWS Lambda with S3 storage triggers.',
      skillsDeveloped: ['AWS Lambda', 'AWS S3', 'TypeScript', 'CloudWatch', 'CI/CD'],
      architectureSteps: [
        'Set up AWS CDK / Terraform stack with S3 bucket and IAM permissions',
        'Write TypeScript Lambda handler triggered on PDF upload to extract text',
        'Store extracted metadata in DynamoDB and emit CloudWatch metrics',
        'Configure GitHub Actions pipeline for zero-downtime deployment'
      ],
      keyFeatures: ['Event-driven architecture', 'Zero-server infrastructure', 'Automated CI/CD', 'Real-time telemetry'],
      githubGuideUrl: 'https://github.com'
    },
    {
      id: 'proj-3',
      title: 'Distributed Real-Time Collaborative Canvas',
      missingSkillTargeted: 'TypeScript & WebSockets',
      difficulty: 'Intermediate' as const,
      estimatedHours: 18,
      description: 'Multiplayer whiteboard application with real-time vector synchronization and optimistic UI updates.',
      skillsDeveloped: ['TypeScript', 'React', 'WebSockets', 'Tailwind CSS', 'State Machines'],
      architectureSteps: [
        'Design conflict-free replicated data types (CRDT) for concurrent cursor tracking',
        'Implement bidirectional WebSocket connection with heartbeat recovery',
        'Build custom canvas rendering engine with smooth interpolation',
        'Deploy live demo with performance monitoring'
      ],
      keyFeatures: ['Sub-50ms sync latency', 'Live cursor presence', 'Export to SVG/PNG', 'Room access codes'],
      githubGuideUrl: 'https://github.com'
    }
  ];

  return {
    jobReadinessScore,
    targetRole,
    analyzedAt: new Date().toISOString(),
    totalSkillsCompared: roleSkills.length,
    strongSkills,
    partialSkills,
    missingSkills,
    careerMatches,
    roadmap,
    resumeReport,
    projectRecommendations,
    agentAnalysis: generateTenPointAgentReport(resume, targetRole, resume.rawText || '')
  };
}

export const FALLBACK_ASSISTANT_ANSWERS: { keywords: string[]; answer: string; suggestedPrompts: string[] }[] = [
  {
    keywords: ['next', 'learn', 'what should i learn', 'priority', 'focus'],
    answer: "Based on your selected role and current resume analysis, your highest return-on-investment skill to learn next is **TypeScript** followed by **Node.js**. \n\nAdding these two skills directly addresses your biggest skill gap, bumping your Job Readiness score from **74% to ~89%**.",
    suggestedPrompts: [
      "How can I master TypeScript in 2 weeks?",
      "Suggest a portfolio project using Node.js & Docker",
      "Why is my job readiness score 74%?"
    ]
  },
  {
    keywords: ['why', 'readiness', 'score', '74', '72', 'gap', 'calculated'],
    answer: "Your **74% Job Readiness** is calculated by weighting the 12 required competencies for your target role against your resume:\n\n• **Strong Matches (5 skills)**: Python (85%), JavaScript (85%), React (80%), SQL (70%), Git (85%).\n• **Missing / Incomplete (4 skills)**: TypeScript (0%), Node.js (0%), Docker (0%), AWS (0%).\n\nBecause Node.js and TypeScript carry 'Critical' importance weighting for Full Stack roles, closing them will quickly push you past the 90% benchmark.",
    suggestedPrompts: [
      "What is the best roadmap to close these gaps?",
      "Show resume improvement suggestions",
      "Which projects should I build?"
    ]
  },
  {
    keywords: ['full-stack', 'fullstack', 'become', 'path', 'how to become'],
    answer: "To become a competitive **Full Stack Developer** from your current baseline:\n\n1. **Step 1: Adopt TypeScript**: Convert your existing React projects to strict TypeScript.\n2. **Step 2: Build a Node.js/Express Backend**: Implement REST/GraphQL endpoints with PostgreSQL.\n3. **Step 3: Containerize with Docker**: Package your frontend & backend in a multi-container Docker Compose.\n4. **Step 4: Cloud Deploy**: Deploy to AWS (EC2/ECS + S3) and showcase the live URL on your resume.",
    suggestedPrompts: [
      "What skills should I learn next?",
      "Suggest portfolio projects",
      "Improve my resume summary"
    ]
  },
  {
    keywords: ['project', 'projects', 'build', 'portfolio', 'idea'],
    answer: "I recommend building the **'Cloud-Native Task & Telemetry Mesh'**:\n\n• **Missing Skills Targeted**: Node.js, Docker, TypeScript.\n• **Tech Stack**: React + Tailwind, Node.js Express (TypeScript), PostgreSQL, Redis cache, Docker Compose.\n• **Why Recruiters Love It**: Demonstrates that you understand real-world asynchronous backend architecture beyond simple frontend UI clones.",
    suggestedPrompts: [
      "Show step-by-step project architecture",
      "What skills should I learn next?",
      "Create an interview preparation plan"
    ]
  },
  {
    keywords: ['summary', 'improve resume', 'ats', 'bullet', 'optimize'],
    answer: "Here is an optimized, ATS-friendly summary tailored to your target role:\n\n> *\"Results-driven Software Engineer with strong proficiency in React, JavaScript, Python, and SQL database design. Experienced in engineering responsive user interfaces for 12,000+ users and building scalable full-stack web applications. Passionate about modern TypeScript, containerized cloud services, and clean architecture.\"*",
    suggestedPrompts: [
      "How do I add measurable metrics to experience bullets?",
      "What missing keywords should I include?",
      "What skills should I learn next?"
    ]
  },
  {
    keywords: ['interview', 'prep', 'preparation', 'mock', 'questions'],
    answer: "Here is your 4-week **Technical Interview Prep Strategy**:\n\n• **Week 1 (Data Structures)**: Master Hash Maps, Two Pointers, and Binary Trees on LeetCode (Focus on Mediums).\n• **Week 2 (Frontend React)**: Practice Virtual DOM, Custom Hooks, useMemo/useCallback, and Web Vitals optimization.\n• **Week 3 (Backend & System Design)**: Study Database Indexing, Caching layers, REST vs GraphQL, and JWT Auth.\n• **Week 4 (Behavioral & STAR)**: Prepare 4 stories demonstrating technical leadership, conflict resolution, and debugging complex bugs.",
    suggestedPrompts: [
      "Give me a sample React interview question",
      "What projects should I build?",
      "What skills should I learn next?"
    ]
  }
];
