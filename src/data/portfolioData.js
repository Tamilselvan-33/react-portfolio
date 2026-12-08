/**
 * Central Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Edit this single file to update your profile, stats, projects, or links.
 * Optional fields left blank ("") are hidden cleanly in the UI until filled.
 */

export const profile = {
  name: 'Tamilselvan A',
  initials: 'TA',
  handle: 'Tamilselvan-33',
  headline: 'Software Developer · Competitive Programmer (ICPC) · Full-Stack & Embedded Builder',
  shortRole: 'B.E. CSE (AI & ML) · 3rd Year @ SECE',
  location: 'Coimbatore, Tamil Nadu',
  hometown: 'Tiruvannamalai',
  tagline: 'Building, breaking, learning, and improving — one line of code at a time.',
  secondaryTagline: 'Turning complex problems into practical software & hardware systems.',
  summary:
    '3rd-year Computer Science (AI & ML) undergraduate at Sri Eshwar College of Engineering. Transitioned from a Biology / Bio-Maths school background into competitive programming (ICPC India Prelims, ~1500 Codeforces, 1690+ LeetCode), full-stack web engineering, and dual-MCU embedded robotics.',
  availability: 'Open to SDE Internships (Google STEP, Backend / Full-Stack) & GSoC',
  links: {
    github: 'https://github.com/Tamilselvan-33',
    leetcode: 'https://leetcode.com/u/CoderTamilselvan/',
    leetcodeHandle: 'CoderTamilselvan',
    // Add your confirmed details below before deploying:
    linkedin: '', // e.g. 'https://www.linkedin.com/in/tamilselvan-a-...'
    codeforces: '', // e.g. 'https://codeforces.com/profile/your_handle'
    email: '', // e.g. 'yourname@gmail.com'
  },
};

export const heroHighlights = [
  { label: 'Codeforces', value: '~1500', sub: 'Competitive Rating' },
  { label: 'ICPC India', value: '4 Solved', sub: 'Preliminary Round' },
  { label: 'LeetCode', value: '1690+', sub: '1080+ Problems' },
  { label: 'Code War 3.0', value: '1st Place', sub: '₹25,000 Prize' },
];

export const aboutStory = {
  journey: [
    {
      phase: 'Origins · Biology to Code',
      text: 'Studied grades 6–10 in a government school and completed higher secondary in Biology / Bio-Maths. Picked up C++ right after 12th grade before entering college and immediately got hooked on Data Structures & Algorithms.',
    },
    {
      phase: 'Competitive Programming & CS Core',
      text: 'Built daily problem-solving discipline through Codeforces, LeetCode, CSES, and CodeChef alongside a Daily LeetCode accountability group — advancing from fundamentals to ICPC India Prelims (4 solved), Segment Trees, and ~1500 Codeforces rating.',
    },
    {
      phase: 'Full-Stack, AI & Hardware Edge',
      text: 'Expanded beyond pure algorithms into production-style full-stack web apps (React, Node.js, FastAPI, MongoDB, Socket.IO), Gemini AI workflows, and real hardware systems using dual ESP32 controllers, PID loops, Firebase telemetry, and 3D-printed CAD enclosures.',
    },
  ],
  philosophy: [
    'Consistency is the key — never leave a day without coding.',
    'Understand how systems work under the hood instead of copying code.',
    'Learn by shipping real software and tuning real hardware.',
  ],
  goals: [
    'Software Development Engineer (SDE) internships & full-time roles',
    'Google STEP & Google Summer of Code (GSoC)',
    'Production backend architecture, Linux/Nginx/Docker deployment',
  ],
};

export const cpStats = {
  metrics: [
    {
      platform: 'Codeforces',
      metric: '~1500',
      detail: 'Consistent contest rating (up from 1100+)',
      accent: 'cyan',
    },
    {
      platform: 'ICPC India Prelims',
      metric: '4 Problems',
      detail: 'Solved in ICPC India Preliminary Round',
      accent: 'emerald',
    },
    {
      platform: 'LeetCode',
      metric: '1690+ Rating',
      detail: '1080+ problems · Top 3000 Biweekly · @CoderTamilselvan',
      accent: 'amber',
    },
    {
      platform: 'Contests & Titles',
      metric: '₹25,000',
      detail: 'Code War 3.0 Winner · DSA GrandMaster Champion',
      accent: 'violet',
    },
  ],
  platforms: ['Codeforces', 'LeetCode', 'CSES', 'CodeChef'],
  topics: [
    'Dynamic Programming',
    'Graph Algorithms',
    'Segment Trees',
    'Cycle Decomposition',
    'Bit Manipulation',
    'Trees & BSTs',
    'Disjoint Set Union (DSU)',
    'Shortest Paths & MST',
    'String Algorithms (KMP)',
    'Binary Search',
    'Sliding Window & Two Pointers',
    'Greedy Algorithms',
    'Custom C++ Contest Templates',
  ],
};

export const skillGroups = [
  {
    title: 'Languages & Core CS',
    icon: 'Terminal',
    items: [
      'C++',
      'Java',
      'Python',
      'C',
      'JavaScript',
      'SQL',
      'DSA',
      'DAA',
      'DBMS',
      'Discrete Math',
    ],
  },
  {
    title: 'Frontend & Web APIs',
    icon: 'Layout',
    items: ['React.js (Vite)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Web Bluetooth API'],
  },
  {
    title: 'Backend & Real-Time',
    icon: 'Server',
    items: ['Node.js', 'Express.js', 'Python FastAPI', 'Flask', 'Spring Boot', 'Socket.IO', 'JWT'],
  },
  {
    title: 'Databases, Cloud & AI',
    icon: 'Database',
    items: [
      'MongoDB (Atlas)',
      'Firebase Realtime DB',
      'Gemini API / AI Studio',
      'Scikit-learn',
    ],
  },
  {
    title: 'Embedded & Robotics',
    icon: 'Cpu',
    items: [
      'ESP32 / ESP32-S3',
      'NodeMCU (ESP8266)',
      'UART Protocol',
      'PID Control',
      'L298N & MD30C Drivers',
      'MPU6050 IMU',
      'Wheel Encoders',
      'YF-S401 Flow Sensors',
      'Linear Actuators & Servos',
    ],
  },
  {
    title: 'CAD, Tools & DevOps',
    icon: 'Wrench',
    items: [
      'Git & GitHub',
      'Docker',
      'Linux (Ubuntu / WSL2)',
      'Nginx',
      'Autodesk Fusion',
      'OpenSCAD',
      'Bambu Studio (PETG 3D Printing)',
      'VS Code (CPH)',
      'IntelliJ IDEA',
      'Arduino IDE',
    ],
  },
];

export const projectCategories = [
  'All',
  'Full-Stack & AI',
  'IoT & Robotics',
  'ML & Academic',
];

export const projects = [
  {
    id: 'custody-guardian',
    title: 'Custody Guardian',
    subtitle: 'Shield by Baseline — Real-Time Law Enforcement & Citizen Alert Platform',
    category: 'Full-Stack & AI',
    status: 'Shipped',
    timeframe: 'Full-Stack Web App',
    featured: true,
    description:
      'Real-time custody monitoring and alert management platform connecting citizens, police officers, and lawyers with automated 24-hour escalation workflows.',
    highlights: [
      'Citizen registration and live custody alert triggers backed by REST APIs.',
      'Bi-directional Socket.IO updates across citizen, officer, and legal dashboards.',
      'Officer workflow to log custody status, health checks, and court-production updates.',
      'Automatic escalation to legal counsel if police do not respond within 24 hours.',
    ],
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
    github: 'https://github.com/Tamilselvan-33/custody-guardian',
    liveDemo: '',
  },
  {
    id: 'public-resource-engine',
    title: 'AI Public Resource Allocation Engine',
    subtitle: 'NCPL Meditech — Emergency Response Optimization Platform',
    category: 'Full-Stack & AI',
    status: 'Shipped',
    timeframe: 'AI + Full-Stack',
    featured: true,
    description:
      'Intelligent allocation platform built for rural healthcare, education, and disaster response — combining regional dispatch tracking with Gemini-powered recommendations.',
    highlights: [
      'Emergency request intake with ambulance and critical resource allocation workflows.',
      'Village and regional telemetry management for disaster intelligence analysis.',
      'Python FastAPI AI service integrated with Gemini API for allocation recommendations and narrative insights.',
      'Interactive AI assistant chatbot for rapid operational summaries.',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'Gemini API'],
    github: '',
    liveDemo: '',
  },
  {
    id: 'aquasense',
    title: 'AquaSense (DT-Project)',
    subtitle: 'IoT Water Level & Dual Flow-Rate Telemetry System',
    category: 'IoT & Robotics',
    status: 'Deployed · Sep 2026',
    timeframe: 'Sep 2026',
    featured: true,
    description:
      'Real-time water level and flow-rate monitoring platform pairing ESP32 hardware sensors with Firebase Realtime Database and a GitHub-hosted live dashboard.',
    highlights: [
      'Dual YF-S401 water flow sensors sampled continuously on an ESP32 microcontroller.',
      'Low-latency cloud telemetry synced to Firebase Realtime Database.',
      'Live web dashboard deployed via GitHub for remote monitoring and usage tracking.',
    ],
    stack: ['ESP32', 'Dual YF-S401 Sensors', 'Firebase Realtime DB', 'Web Dashboard', 'C++'],
    github: 'https://github.com/Tamilselvan-33/DT-Project',
    liveDemo: '',
  },
  {
    id: 'rover-aura32',
    title: 'Rover_AURA32',
    subtitle: 'Dual-ESP32 Agricultural Seeding & Drilling Rover',
    category: 'IoT & Robotics',
    status: 'Built · Aug–Oct 2026',
    timeframe: 'Aug–Oct 2026',
    featured: true,
    description:
      'Autonomous and remote-operated agricultural rover engineered for automated drilling and seeding using a split dual-microcontroller UART architecture.',
    highlights: [
      'Dual-ESP32 architecture separating Navigator (locomotion) and Machinist (actuation) controllers over UART.',
      'Browser-based wireless control interface built with the Web Bluetooth API.',
      'Closed-loop motion with wheel encoders, linear actuators, servos, and high-current motor drivers.',
      'Custom mechanical assemblies designed in CAD and 3D-printed in PETG.',
    ],
    stack: ['Dual ESP32', 'UART', 'Web Bluetooth API', 'Wheel Encoders', 'Linear Actuators', 'CAD / 3D Printing'],
    github: '',
    liveDemo: '',
  },
  {
    id: 'pid-maze-robot',
    title: 'ESP32 PID Maze-Solving Robot',
    subtitle: 'High-Speed Line Tracking & Autonomous Maze Navigation',
    category: 'IoT & Robotics',
    status: 'Built & Tuned · Jul–Aug 2026',
    timeframe: 'Jul–Aug 2026',
    featured: false,
    description:
      'Autonomous line-following and maze-solving robot powered by an ESP32 WROOM-32 with tuned PID control and junction path optimization.',
    highlights: [
      '5-sensor IR array feeding a real-time PID control loop for smooth PWM motor corrections.',
      'Junction detection and left-hand wall-following algorithm for maze solving.',
      'Built on ESP32 WROOM-32, L298N motor driver, LM2596 buck converter, and dual 18650 power.',
    ],
    stack: ['ESP32 WROOM-32', 'PID Control', '5-IR Array', 'L298N', 'PWM', 'C++'],
    github: '',
    liveDemo: '',
  },
  {
    id: 'hotel-booking-ml',
    title: 'Hotel Booking Demand Prediction',
    subtitle: 'End-to-End ML Pipeline & Flask Web Application',
    category: 'ML & Academic',
    status: 'Shipped',
    timeframe: 'Machine Learning',
    featured: false,
    description:
      'Machine learning demand forecasting app trained on 119,390 historical booking records, wrapped in a Flask API with MongoDB persistence.',
    highlights: [
      'Cleaned 119,390 records from 32 raw columns down to 29 engineered features.',
      'Random Forest Regressor achieved 6.96 MAE and 0.969 R² score on validation.',
      'Predicts expected booking counts, guest/night estimates, and Low/Mid/High demand tiers.',
    ],
    stack: ['Python', 'Flask', 'Scikit-learn', 'Random Forest', 'MongoDB'],
    github: '',
    liveDemo: '',
  },
  {
    id: 'lap-compare',
    title: 'Lap Compare',
    subtitle: 'Side-by-Side Laptop Hardware Specification Comparator',
    category: 'ML & Academic',
    status: 'Academic Project',
    timeframe: 'App Design & Dev',
    featured: false,
    description:
      'Web application built for Application Design & Development to compare laptop specifications and help users evaluate hardware trade-offs clearly.',
    highlights: [
      'Structured specification comparison across CPU, GPU, memory, storage, and display.',
      'Clean side-by-side layout focused on fast decision making.',
    ],
    stack: ['React / Web', 'JavaScript', 'CSS', 'UI Design'],
    github: '',
    liveDemo: '',
  },
];

export const hackathonConcepts = [
  {
    title: 'SIH 2026 — Autodesk PS 112 (SIH26112)',
    badge: 'Smart India Hackathon Concept',
    description:
      'Autonomous Mobile Robot (AMR) and warehouse automation platform concept combining robotics navigation with additive manufacturing workflows.',
  },
  {
    title: 'Temple & Pilgrimage Crowd Management',
    badge: 'Ideathon Concept',
    description:
      'Computer vision people counting, crowd density detection, and automated gate flow control.',
  },
  {
    title: 'Smart Loan Application Assistant',
    badge: 'Ideathon Concept',
    description:
      'Financial eligibility analysis, document scanning, loan matching, and Tamil voice interaction.',
  },
  {
    title: 'Smart Port / Airport Baggage Tracking',
    badge: 'Ideathon Concept',
    description:
      'Intelligent baggage tracking, routing visibility, and status monitoring architecture.',
  },
];

export const education = {
  institution: 'Sri Eshwar College of Engineering (SECE)',
  degree: 'B.E. Computer Science and Engineering (AI & ML)',
  period: '2024 – Present · 3rd-Year Undergraduate',
  location: 'Coimbatore, Tamil Nadu',
  coursework: [
    'Design & Analysis of Algorithms (DAA)',
    'Database Management Systems (DBMS)',
    'Discrete Mathematics',
    'Data Structures & Algorithms',
    'Machine Learning Fundamentals',
  ],
  priorSchooling:
    'Higher Secondary in Biology / Bio-Maths; Grades 6–10 in a government school. Self-taught C++ after 12th grade prior to starting B.E.',
  // Add your verified latest CGPA below if you want it displayed on the Education card:
  cgpa: '',
};
