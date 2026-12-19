/* Edit profile, project, experience and certificate information here. */
const BIO = {
  name: 'Praveen Kumar E',
  title: 'AI & Data Science Engineer',
  email: 'praveen1922007@gmail.com',
  phone: '+91 6374507701',
  whatsapp: 'https://wa.me/916374507701',
  linkedin: 'https://www.linkedin.com/in/praveen-kumar-e-952444358',
  github: 'https://github.com/PraveenKumarE1',
  location: 'Dindigul, Tamil Nadu, India'
};

const STATS = [
  { value: '3rd', label: 'Year' },
  { value: 'AI & DS', label: 'Department' },
  { value: '18+', label: 'GitHub Projects' },
  { value: '7+', label: 'Certifications' }
];

const TRAITS = ['Effective Communicator', 'Quick Learner', 'Team Collaborator', 'Analytical Thinker', 'Problem Solver', 'Hackathon Finalist'];

const CATEGORIES = ['Computer Vision', 'Healthcare AI', 'Generative AI', 'Full-Stack AI'];
const CATEGORY_COLORS = { 'Computer Vision': '#283c58', 'Healthcare AI': '#503843', 'Generative AI': '#788574', 'Full-Stack AI': '#a85e36' };
const CATEGORY_DESC = {
  'Computer Vision': 'Real-time vision pipelines for safety & monitoring',
  'Healthcare AI': 'Medical imaging & clinical screening systems',
  'Generative AI': 'LLM-powered assistants & agentic workspaces',
  'Full-Stack AI': 'End-to-end data-driven web platforms'
};

const PROJECTS = [
  {
    title: 'Driver Drowsiness Detection', subtitle: 'AI Road Safety & Fatigue Monitoring System',
    tagline: 'Real-time 478-landmark computer vision fatigue & distraction analytics', category: 'Computer Vision',
    problem: 'Driver fatigue and micro-sleeps on highways cause severe accidents when there is no continuous real-time alertness monitoring inside the cabin.',
    solution: 'Engineered a resilient OpenCV + MediaPipe 478-landmark pipeline with CLAHE lighting normalization, hysteresis EAR/MAR state tracking, 3D head pose estimation, audio alarms, and SQLite telemetry reports.',
    features: ['MediaPipe 478-landmark face mesh with CLAHE lighting enhancement', 'Eye Aspect Ratio (EAR) blink & prolonged eye-closure detection', '8-point inner-lip Mouth Aspect Ratio (MAR) yawn rate tracking', 'Time-weighted fatigue scoring, audio alerts & SQLite telemetry reports'],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Streamlit', 'NumPy', 'Pandas', 'SQLite', 'Pygame'],
    github: 'https://github.com/PraveenKumarE1/driver-drowsiness-detection-'
  },
  {
    title: 'Rentina Care', subtitle: 'Diabetic Retinopathy Screening System',
    tagline: 'Computer Vision & Deep Learning for Retinal Image Analysis', category: 'Healthcare AI',
    problem: 'Diabetic retinopathy screening requires early detection of microaneurysms, hemorrhages, and vessel anomalies, which is slow without automated computer vision triage.',
    solution: 'Built a multi-stage medical screening pipeline combining optical-disc & vessel extraction, PyTorch CNN classification (APTOS 2019 / IDRiD datasets), PyDICOM support, lesion overlays, and de-identified SQLite records.',
    features: ['Automated retinal image quality grading & contrast normalization', 'Blood vessel segmentation and optic-disc localization proposals', 'Diabetic retinopathy severity grading (Clinical Scale 0–4) via PyTorch CNN', 'Lesion visualization overlays, PyDICOM ingestion & SQLite clinical reports'],
    tech: ['Python', 'PyTorch', 'OpenCV', 'Flask', 'MATLAB', 'PyDICOM', 'SQLite'],
    github: 'https://github.com/PraveenKumarE1/Rentina-care-'
  },
  {
    title: 'Chatbot (GSK Bot)', subtitle: 'Gemini 2.5 Flash Conversational AI Assistant',
    tagline: 'Fast, responsive generative AI assistant powered by Google Gemini & Streamlit', category: 'Generative AI',
    problem: 'Users need a fast, distraction-free AI assistant with secure API credential handling and instant response streaming without heavy client overhead.',
    solution: "Developed a clean Streamlit interface powered by the Gemini 2.5 Flash model with python-dotenv credential isolation, async spinner feedback, and resilient exception handling.",
    features: ['Low-latency conversational Q&A powered by Gemini 2.5 Flash', 'Clean, wide-layout Streamlit search & chat web interface', 'Environment-isolated API key management via python-dotenv', 'Graceful error recovery and real-time response states'],
    tech: ['Python', 'Streamlit', 'Gemini 2.5 Flash', 'Google GenAI', 'python-dotenv'],
    github: 'https://github.com/PraveenKumarE1/chatbot_'
  },
  {
    title: 'Nexus AI', subtitle: 'Autonomous AI Coding Workspace & Agent Engine',
    tagline: 'Codex-style personal AI workspace with online & offline LLM modes', category: 'Generative AI',
    problem: 'Developers need a unified coding workspace that seamlessly bridges cloud LLMs, local OpenAI-compatible model servers, and offline browser fallback.',
    solution: 'Architected a TypeScript + React workspace backed by a Node.js API server with configurable MODEL_BASE_URL routing, strict security boundaries, and offline assistance.',
    features: ['Interactive IDE workspace with live file explorer & AI agent panel', 'Tri-mode runtime: Cloud Node API, Offline Engine, and Local LLM server', 'Configurable OpenAI-compatible endpoint & API key routing', 'Containerized full-stack setup with Docker Compose & test suite'],
    tech: ['TypeScript', 'React', 'Node.js', 'LLM APIs', 'Docker', 'Tailwind CSS'],
    github: 'https://github.com/PraveenKumarE1/nexus-ai'
  },
  {
    title: 'Campus AI (Collegewise)', subtitle: 'Real-Time College & Career Intelligence Platform',
    tagline: 'Full-stack TNEA cutoff analytics, placement metrics & campus insights', category: 'Full-Stack AI',
    problem: 'Engineering aspirants struggle to compare admission chances, verified fees, placement records, and day-to-day campus policies across hundreds of colleges.',
    solution: 'Built a full-stack TypeScript platform with automatic TNEA cutoff calculation, budget and placement weighting sliders, and verified campus policy indicators.',
    features: ['Automatic Tamil Nadu TNEA cutoff calculation from PCM scores', 'Budget, placement priority, and infrastructure preference filtering', 'Verified college fee structure & placement analytics explorer', 'Containerized full-stack backend with SQLite persistence'],
    tech: ['TypeScript', 'React', 'Express', 'SQLite', 'Docker', 'Tailwind CSS'],
    github: 'https://github.com/PraveenKumarE1/campus-ai'
  }
];

const SKILLS = [
  { title: 'Programming Languages', subtitle: 'Core programming & query languages powering AI pipelines, backend services, and web UI.', items: ['Python', 'Java', 'HTML', 'SQL'] },
  { title: 'Domains', subtitle: 'Engineering verticals combining intelligent systems, data insights, and full-stack web apps.', items: ['Artificial Intelligence', 'Data Science', 'Full-Stack Web Development'] },
  { title: 'Core Areas', subtitle: 'Analytical and deep learning foundations driving computer vision and predictive models.', items: ['AI', 'ML', 'Data Analysis'] },
  { title: 'Database', subtitle: 'Structured relational tables and high-speed NoSQL document databases for production.', items: ['MongoDB', 'MySQL'] },
  { title: 'Frameworks', subtitle: 'Component-driven React interfaces and asynchronous Node.js backend runtimes.', items: ['Node.js', 'React.js'] },
  { title: 'Tools', subtitle: 'Everyday IDEs, cloud GPU notebooks, AWS infrastructure, GitHub, and Claude AI.', items: ['VS Code', 'Colab', 'GitHub', 'AWS', 'Claude'] }
];

const EXPERIENCE = [
  { year: 'Sept 30, 2026', role: 'AI Autonomous Smart City Hackathon 2026', org: 'Innovation Hacks Category (Judged by Google, Amazon, Meta, IBM, Deloitte)', type: 'Hackathon', desc: 'Built autonomous AI smart-city software solutions in the AI Autonomous Smart City Hackathon 2026 under the Innovation Hacks category.' },
  { year: 'Sept 21, 2026', role: 'National Level Hackathon 2k26', org: 'K.L.N. College of Engineering (Dept of CSE / IIC & ACE)', type: 'Hackathon', desc: 'Participated in the National Level Hackathon 2k26 (Online Mode, sponsored by KAIRAA Blockchain Academy).' },
  { year: '2026', role: 'Smart India Hackathon (SIH) 2026 Preparation Lead', org: 'Shree Venkateshwara Hi-Tech Engineering College', type: 'Hackathon', desc: 'Active participant in Smart India Hackathon (SIH) 2026 preparation sessions, system architecture reviews, and technical workshops.' },
  { year: 'Jun 17 – Jul 01, 2026', role: 'Generative AI Inplant Training', org: 'Fantasy Solution, Trichy', type: 'Industrial Training', desc: 'Completed industrial training on Generative AI — prompt engineering, LLM integration, and AI applications.' },
  { year: 'Feb 27, 2026', role: "Paper War – GALAXY'26", org: 'Association of ECE, Government College of Engineering, Erode', type: 'Achievement', desc: "Presented in 'Paper War' on 'The Version of AI' at GALAXY'26, Government College of Engineering, Erode." },
  { year: 'Feb 2026', role: 'Paper Pitch – SYNERGIA 2K26', org: '21st National Level Technical Symposium, Velalar College of Engineering and Technology, Erode', type: 'Achievement', desc: 'Presented a technical paper at SYNERGIA 2K26 national-level technical symposium organized by the Dept. of AI & DS.' },
  { year: 'Dec 2025 – Jan 2026', role: 'Data Science Intern', org: 'CodeAlpha (Virtual Internship Program)', type: 'Internship', desc: 'Completed a one-month virtual Data Science internship, applying Python data analysis and exploratory data analysis (EDA) on real-world datasets.' }
];

const CERTS = [
  { title: 'AI Autonomous Smart City Hackathon 2026', badge: 'INNOVATION HACKS CATEGORY', issuer: 'Judged by Google, Amazon, Meta, IBM, Deloitte', date: 'Sept 30, 2026', code: 'AI for a Smarter Tomorrow · Innovation Hacks', color: '#0891B2', image: 'smart_city_hackathon_2026.jpg' },
  { title: 'National Level Hackathon 2k26', badge: 'CERTIFICATE OF PARTICIPATION', issuer: 'K.L.N. College of Engineering (Dept of CSE / IIC & ACE)', date: 'Sept 21, 2026', code: 'Sponsored by KAIRAA Blockchain Academy', color: '#10B981', image: 'kln_hackathon_2k26.jpg' },
  { title: 'Generative AI Inplant Training', badge: 'ACCOMPLISHMENT', issuer: 'Fantasy Solution, Trichy', date: 'Jun 17 – Jul 01, 2026', code: 'Student Reg: 732524AD092', color: '#F59E0B', image: 'certificates/cert_fantasy.jpg' },
  { title: 'Paper War – The Version of AI', badge: 'PARTICIPATION', issuer: "Govt. College of Engineering, Erode (GALAXY'26)", date: 'Feb 27, 2026', code: 'National Technical Event', color: '#EC4899', image: 'certificates/cert_galaxy.jpg' },
  { title: 'Claude 101', badge: 'CERTIFIED', issuer: 'Anthropic', date: '2026', code: 'Anthropic Certified', color: '#7C3AED', image: 'certificates/cert_claude.jpg' },
  { title: 'Python Programming', badge: 'CERTIFIED', issuer: 'GUVI | HCL · Google for Education Partner', date: 'Sept 10, 2025', code: 'Certificate ID: c27f17408e13c88575', color: '#10B981', image: 'certificates/cert_python.jpg' },
  { title: 'Enhancing Soft Skills and Personality', badge: 'ELITE CERTIFIED (62%)', issuer: 'IIT Kanpur via SWAYAM / NPTEL', date: 'Feb – Apr 2025', code: 'Roll No: NPTEL25HS87S1045100627', color: '#3B82F6', image: 'certificates/cert_nptel.jpg' }
];

