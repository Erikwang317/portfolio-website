export const navLinks = [
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
  { id: 'skills', title: 'Skills' },
  { id: 'about', title: 'About' },
  { id: 'contact', title: 'Contact' },
]

export const experiences = [
  {
    title: 'Software Engineer',
    company: 'MathWorks',
    date: 'June 2025 — Present',
    points: [
      'Developed internal agentic AI tools and skill modules to standardize cross-functional workflows, enabling consistent orchestration.',
      'Modernized a critical on-prem Java cron job to AWS EKS, converting it into a containerized cloud-native scheduled workload.',
      'Built a GitHub Actions CI/CD pipeline to atomically manage non-snapshot artifacts, reducing manual deployment effort by 70%.',
      'Architected a Japanese tokenizer with query augmentation, enabling a cloud-compatible search solution across environments.',
    ],
  },
  {
    title: 'Founding Engineer',
    company: 'Venream',
    date: 'June 2024 — Present',
    points: [
      'Engineered e-commerce platform using MedusaJS, customizing the frontend with React, achieving 95.6% customer satisfaction rate.',
      'Administered technical team of 12 interns to enhance platform functionality, contributing to 20% increase in operational efficiency.',
      'Remodeled landing page through code reviews and significantly boosted code reusability, efficiency, and collaboration by 30%.',
      'Coordinated meetings to convert business ideas into actionable features, steering company direction and advancing product value.',
    ],
  },
  {
    title: 'Full-Stack Engineer Intern',
    company: 'ThankUPet',
    date: 'May 2024 — Present',
    points: [
      'Led engineering efforts that developed tailored full-stack architecture, optimizing backend and frontend integration effectively.',
      'Managed CI/CD processes with Vercel and GitHub Actions, achieving 99.9% uptime while reducing deployment errors by 50%.',
      'Utilized Flutter framework and Supabase for smooth development of mobile app, improving user experience for over 300 customers.',
    ],
  },
  {
    title: 'Angular Developer Intern',
    company: 'iSolvRisk Inc',
    date: 'March 2023 — September 2023',
    points: [
      'Engineered user-responsive Angular web application with Auth0 to notably improve UI accessibility and reduce login issues by 25%.',
      'Crafted and integrated new features for over 10 web pages using Angular, serving 100+ customers with diverse and varied needs.',
      'Spearheaded React-based web development project, incorporating music visualizer models to enhance user engagement by 15%.',
    ],
  },
  {
    title: 'Machine Learning Engineer Intern',
    company: 'Amino Capital',
    date: 'May 2022 — August 2022',
    points: [
      'Implemented LSTM neural networks for precise investment trend prediction, achieving 10% increase in portfolio performance targets.',
      'Utilized Latent Dirichlet Allocation for topic modeling, empowering decision-makers with representation of investment opportunities.',
      'Established data processing pipeline, handling over 30,000 articles with NLP-driven word embeddings for detailed sentiment analysis.',
    ],
  },
]

export const projects = [
  {
    name: 'Dynamic Environment Generation',
    description:
      'Pioneered inventive training solution for unconditioned data on conditional model with variational autoencoder and vector quantizer.',
    tags: ['TensorFlow', 'Python', 'VAE', 'Deep Learning'],
    link: 'https://devpost.com/software/dynamic-environment-generation-in-classic-video-games',
  },
  {
    name: 'Particle System',
    description:
      'Designed and implemented over 10 particle systems utilizing OpenGL and OpenCL to handle diverse textures and complex simulations.',
    tags: ['C++', 'OpenGL', 'OpenCL'],
    link: 'https://github.com/Erikwang317/CSCI1230_Final_Project',
  },
  {
    name: 'Sentiment Analysis',
    description:
      'Established data processing pipeline, handling over 30,000 articles with NLP-driven word embeddings for detailed sentiment analysis.',
    tags: ['Python', 'NLP', 'Cloud'],
    link: 'https://github.com/Erikwang317/ARM_NewsAnalysis',
  },
]

export const skills = {
  'Languages': ['Python', 'JavaScript', 'TypeScript', 'C++', 'Java', 'HTML', 'CSS'],
  'ML / AI': ['TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'Deep Learning'],
  'Web & Tools': ['React', 'Tailwind CSS', 'Git', 'Figma', 'Angular', 'Flutter'],
}

export const education = [
  {
    school: 'Brown University',
    degree: 'M.S. in Computer Science',
    date: '2023 — 2025',
    courses: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Graphics', 'Software Engineering'],
  },
  {
    school: 'Colgate University',
    degree: 'B.A. Computer Science & Economics',
    date: '2019 — 2023',
    courses: ['Data Structures & Algorithms', 'Computer Networks', 'Data Visualization', 'Applied Econometrics'],
  },
]

export const socialLinks = {
  github: 'https://github.com/Erikwang317',
  linkedin: 'https://www.linkedin.com/in/haiyang-wang317/',
  email: 'mailto:wanghaiyang317@gmail.com',
}
