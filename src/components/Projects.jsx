import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, X, ChevronRight } from 'lucide-react';
import { FaFilm, FaRobot, FaNewspaper, FaBrain, FaCode, FaDocker, FaServer, FaMicrochip, FaEye, FaTerminal, FaDna } from 'react-icons/fa';

const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
);

const projects = [
  {
    title: 'Netflix OTT Platform',
    subtitle: 'Full-Stack Video Streaming App',
    category: 'Full-Stack',
    icon: FaFilm,
    color: 'from-red-600 to-rose-500',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    description: 'A Netflix-style OTT platform supporting real-time video streaming, JWT authentication, and role-based access control, used by 100+ test users.',
    points: [
      'Developed with real-time video streaming and 95%+ mobile responsiveness',
      'Implemented JWT authentication with bcrypt hashing and role-based access control',
      'Eliminated unauthorized access during UAT with secure auth flow',
    ],
    github: 'https://github.com/MouleeswaranR/Netflix-clone',
  },
  {
    title: 'SteveGuard – AI Code Reviewer',
    subtitle: 'AI-Driven GitHub PR Code Review',
    category: 'AI/Full-Stack',
    icon: FaRobot,
    color: 'from-purple-600 to-fuchsia-500',
    tags: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Pinecone DB'],
    description: 'An AI-driven code review system analyzing 100% of GitHub pull requests using RAG with Pinecone and Google Gemini AI, with real-time review generation.',
    points: [
      'Engineered RAG pipeline with Pinecone and Google Gemini AI for PR analysis',
      'Integrated GitHub webhooks and Octokit API for real-time automated review within seconds',
      'Designed tier-based access model: 5 free repos and unlimited Pro repositories',
    ],
    github: 'https://github.com/MouleeswaranR/SteveGuard---CodeReviewer',
  },
  {
    title: 'News Summarizer',
    subtitle: 'Automated AI News Digest',
    category: 'AI/Full-Stack',
    icon: FaNewspaper,
    color: 'from-blue-600 to-cyan-500',
    tags: ['Python', 'AI', 'NLP', 'Automation'],
    description: 'An automated news summarization tool that fetches, processes, and condenses news articles using AI, with scheduled background task execution.',
    points: [
      'Automated fetching and summarizing of news articles using AI/NLP',
      'Implemented scheduled background task with configurable execution timing',
      'CI/CD-integrated with GitHub Actions for automated PR reviews',
    ],
    github: 'https://github.com/MouleeswaranR/news_summarizer',
  },
  {
    title: 'LLM From Scratch',
    subtitle: 'Large Language Model Implementation',
    category: 'ML/Deep Learning',
    icon: FaBrain,
    color: 'from-violet-600 to-purple-500',
    tags: ['Python', 'PyTorch', 'Transformers', 'Jupyter'],
    description: 'Built a Large Language Model from scratch, implementing transformer architecture including attention mechanisms, MoE layers, and model training from first principles.',
    points: [
      'Implemented transformer architecture: attention, MoE, positional encoding from scratch',
      'Trained and evaluated neural network architecture end-to-end',
      'Deep dive into LLM internals for learning and research purposes',
    ],
    github: 'https://github.com/MouleeswaranR/LLM-From-Scratch',
  },
  {
    title: 'Complete Neural Network',
    subtitle: 'Neural Network Built from Scratch',
    category: 'ML/Deep Learning',
    icon: FaBrain,
    color: 'from-pink-600 to-rose-500',
    tags: ['Python', 'NumPy', 'Jupyter', 'Deep Learning', 'Backpropagation'],
    description: 'A complete neural network implementation from scratch without any deep learning frameworks — covering forward pass, backpropagation, activation functions, and gradient descent.',
    points: [
      'Implemented forward and backward propagation from scratch using only NumPy',
      'Built activation functions (ReLU, Sigmoid, Softmax) and loss functions manually',
      'Demonstrated deep understanding of gradient descent and weight optimization',
    ],
    github: 'https://github.com/MouleeswaranR/CompleteNeuralNetwork',
  },
  {
    title: 'Cursor Autocomplete',
    subtitle: 'AI-Powered Code Completion Engine',
    category: 'AI/Full-Stack',
    icon: FaCode,
    color: 'from-fuchsia-600 to-pink-500',
    tags: ['TypeScript', 'LSP', 'AI', 'Developer Tools'],
    description: 'An intelligent cursor autocomplete system with LSP (Language Server Protocol) integration, prefix builder, and replacement region support for AI-powered code suggestions.',
    points: [
      'Implemented LSP service with prefix builder for context-aware completions',
      'Built replacement region and suffix region with cross-file symbol extraction',
      'Deployed with CI/CD pipeline via automated GitHub PR workflow',
    ],
    github: 'https://github.com/MouleeswaranR/cursor_autocomplete',
  },
  {
    title: 'K8s Full-Stack Chat App',
    subtitle: 'Kubernetes-Orchestrated Real-Time Chat',
    category: 'DevOps',
    icon: FaDocker,
    color: 'from-cyan-600 to-blue-500',
    tags: ['Kubernetes', 'Docker', 'Jenkins', 'Node.js', 'Socket.io', 'Nginx'],
    description: 'A scalable real-time chat application containerized with Docker and orchestrated with Kubernetes, featuring a full CI/CD pipeline via Jenkinsfile and Nginx reverse proxy.',
    points: [
      'Added Kubernetes (k8s) manifests for container orchestration and deployment',
      'Containerized frontend and backend with Docker Compose and Nginx reverse proxy',
      'Integrated Jenkinsfile for CI/CD pipeline automation',
      'Implemented JWT authentication and real-time messaging via Socket.io',
    ],
    github: 'https://github.com/MouleeswaranR/k8-full-stack_chatApp',
  },
  {
    title: 'DevOps 3-Tier App',
    subtitle: 'Containerized 3-Tier Architecture',
    category: 'DevOps',
    icon: FaServer,
    color: 'from-orange-600 to-amber-500',
    tags: ['Docker', 'Docker Compose', 'Java', 'Spring Boot', 'MySQL', 'Nginx'],
    description: 'A production-ready 3-tier application (frontend, backend, database) fully containerized with Docker Compose, using Spring Boot for the API layer and Nginx for the web server.',
    points: [
      'Architected 3-tier deployment: Nginx frontend, Spring Boot backend, MySQL database',
      'Orchestrated all services with Docker Compose for single-command deployment',
      'Configured Nginx as reverse proxy for the frontend layer',
    ],
    github: 'https://github.com/MouleeswaranR/devops-3_tier_app',
  },
  {
    title: 'Autogradless Transformer',
    subtitle: 'GPT-style Transformer Without Autograd',
    category: 'ML/Deep Learning',
    icon: FaMicrochip,
    color: 'from-indigo-600 to-purple-600',
    tags: ['Python', 'CuPy', 'CUDA', 'Transformer', 'GPT', 'Backpropagation'],
    description: 'A minimal GPT-style transformer implemented entirely from scratch using CuPy — with manual forward and backward passes, no automatic differentiation library.',
    points: [
      'Built all transformer modules (MultiHeadAttention, LayerNorm, Embeddings, FFN, TransformerBlock) without PyTorch autograd',
      'Implemented manual backward passes and gradient accumulation using CuPy (GPU-accelerated NumPy)',
      'Trained on the tiny Shakespeare dataset with model save/load and text inference',
    ],
    github: 'https://github.com/MouleeswaranR/AI_Implementations/tree/main/3.AutoGradLess_Transformer',
  },
  {
    title: 'MultiModal Transformers',
    subtitle: 'Vision & Multimodal Transformer Implementations',
    category: 'ML/Deep Learning',
    icon: FaEye,
    color: 'from-teal-600 to-cyan-500',
    tags: ['Python', 'Jupyter', 'Vision Transformer', 'NanoVLM', 'Swin', 'DETR', 'TimeSFormer'],
    description: 'A comprehensive collection of multimodal transformer implementations — from basic self-attention to Vision Transformers, NanoVLM, Swin Transformers, Detection Transformers, and TimeSFormer.',
    points: [
      'Implemented self-attention (simplified & trainable weights) and Multi-Head Attention from scratch',
      'Built Vision Transformer (ViT), Data-Efficient Image Transformer (DeiT), and Swin Transformer',
      'Implemented NanoVLM (Vision-Language Model), Detection Transformer (DETR), and TimeSFormer for video understanding',
    ],
    github: 'https://github.com/MouleeswaranR/MultiModal_Transformers',
  },
  {
    title: 'Simple AI Coding Agent',
    subtitle: 'Gemini-Powered Autonomous Coding Agent',
    category: 'AI/Full-Stack',
    icon: FaTerminal,
    color: 'from-green-600 to-emerald-500',
    tags: ['Python', 'Google Gemini API', 'AI Agent', 'Tool Use', 'Automation'],
    description: 'An AI-powered coding agent built with Google Gemini API that can read, explain, create, and fix code files through natural language prompts — operating context-aware within project directories.',
    points: [
      'Built function-calling loop enabling the agent to read files, write files, and detect bugs autonomously',
      'Integrated Google Gemini API (google-genai) for natural language understanding and reasoning',
      'Supports context-aware directory navigation and logical bug fixing via CLI prompts',
    ],
    github: 'https://github.com/MouleeswaranR/simple_ai_coding_agent',
  },
  {
    title: 'Neural Network from Scratch (AI-Practice)',
    subtitle: 'Hands-on Deep Learning from First Principles',
    category: 'ML/Deep Learning',
    icon: FaDna,
    color: 'from-purple-700 to-violet-500',
    tags: ['Python', 'NumPy', 'Jupyter', 'Neural Network', 'Backpropagation'],
    description: 'A hands-on practice repository implementing neural networks from the ground up — covering forward propagation, backpropagation, and weight updates without any ML framework.',
    points: [
      'Implemented multi-layer neural network with forward and backward passes from scratch',
      'Coded gradient descent, weight initialization, and activation functions manually',
      'Built to deeply understand core deep learning mechanics beyond framework abstractions',
    ],
    github: 'https://github.com/MouleeswaranR/AI-Practice',
  },
];

const categories = ['All', 'Full-Stack', 'AI/Full-Stack', 'ML/Deep Learning', 'DevOps'];

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.85, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.85, y: 40 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative glass-dark rounded-3xl p-8 max-w-lg w-full z-10 border border-purple-500/30"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white cursor-none">
          <X size={20} />
        </button>

        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-3xl mb-5 glow-purple`}>
          <project.icon size={40} className="text-white" />
        </div>

        <div className="tag mb-2">{project.category}</div>
        <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
        <p className="text-purple-400 text-sm mb-4">{project.subtitle}</p>
        <p className="text-white/65 text-sm leading-relaxed mb-5">{project.description}</p>

        <ul className="space-y-2 mb-6">
          {project.points.map((p, i) => (
            <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
              <ChevronRight size={14} className="text-purple-400" />
              {p}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 text-sm">
              <GithubIcon size={15} /> View on GitHub
            </a>
          )}
          {project.website && (
            <a href={project.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all text-sm">
              <ExternalLink size={15} /> Visit Website
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section relative overflow-hidden bg-grid">
      <div className="orb w-96 h-96 bg-purple-700 top-0 left-1/3 opacity-10" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="tag mb-4">Portfolio</span>
          <h2 className="section-title gradient-text mt-3">Featured Projects</h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto">
            A curated selection of design and development projects showcasing my range of skills.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-none ${
                filter === cat ? 'gradient-purple text-white shadow-lg' : 'glass text-white/60 hover:text-white'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="glass-dark rounded-2xl p-6 poly-card cursor-none group relative overflow-hidden"
                onClick={() => setSelected(project)}
              >
                {/* Shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="animate-shimmer absolute inset-0 rounded-2xl" />
                </div>

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110`}>
                  <project.icon size={28} className="text-white" />
                </div>

                <div className="tag mb-2 text-xs">{project.category}</div>
                <h3 className="font-bold text-white text-lg mb-1">{project.title}</h3>
                <p className="text-purple-400 text-sm mb-3">{project.subtitle}</p>
                <p className="text-white/55 text-sm line-clamp-2 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0,3).map(t => <span key={t} className="tag text-xs">{t}</span>)}
                </div>

                <div className="flex items-center gap-1.5 text-purple-400 text-sm font-medium group-hover:gap-3 transition-all duration-300">
                  View Details <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
