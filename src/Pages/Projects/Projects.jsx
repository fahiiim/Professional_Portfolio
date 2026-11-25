import { CheckCircle2, ExternalLink } from 'lucide-react';
import llmFineTuningArchitecture from '../../assets/llm-fine-tuning-architecture.svg';
import ratedDocsLogo from '../../assets/rateddocs-icon.svg';
import ratedDocsPreview from '../../assets/rateddocs-preview.png';
import gocustifyLogo from '../../assets/gocustify-icon.svg';
import gocustifyPreview from '../../assets/gocustify-preview.png';

const liveProjects = [
  {
    title: 'Right Route App',
    href: 'https://getrightroute.app/',
    action: 'Open Live App',
    tech: ['AWS', 'FastAPI', 'OpenAI', 'NLP', 'AWS Textract'],
    image: 'https://github.com/user-attachments/assets/1af46ae1-1b92-401f-bdab-03ce3e1dc2ba',
    description: 'AI-powered U.S. route-processing platform that automatically extracts route information from permit documents using AWS Textract, OpenAI, NLP and FastAPI.',
    noteLabel: 'Contribution',
    note: 'System architecture and the end-to-end AI route-processing pipeline.',
  },
  {
    title: 'CaseZys: The USA Legal RAG Assistant',
    href: 'https://casezys.com/',
    action: 'Open Live App',
    tech: ['LangChain', 'FAISS', 'FastAPI', 'OpenAI'],
    image: 'https://github.com/user-attachments/assets/fe12c12d-f36b-4e3f-a4ad-dd8ea019749e',
    description: 'Production-grade legal assistant for U.S. Federal and Michigan State law, powered by semantic retrieval, article-level indexing and LLM-based reasoning.',
    noteLabel: 'Performance',
    note: 'Optimized retrieval and orchestration for sub-2-second responses.',
  },
  {
    title: 'RatedDocs: AI Dental Tourism SaaS',
    href: 'https://rateddocs.com/',
    action: 'Open Live App',
    logo: ratedDocsLogo,
    image: ratedDocsPreview,
    tech: ['Python', 'FastAPI', 'Computer Vision', 'NLP', 'Recommendation Systems', 'Supabase', 'PostgreSQL', 'Stripe Escrow'],
    description: 'Global SaaS marketplace connecting international patients with vetted overseas dental clinics. Powered by AI-guided dental procedure matching, smile analysis simulations, and automated treatment dossier generation.',
    noteLabel: 'AI & Systems Architecture',
    note: 'Architected automated clinical record intake, intelligent doctor-patient recommendation engine, and treatment feasibility scoring pipelines.',
  },
  {
    title: 'GoCustify: AI CRM Platform',
    href: 'https://gocustify.com/',
    action: 'Open Live App',
    logo: gocustifyLogo,
    image: gocustifyPreview,
    tech: ['FastAPI', 'Voice AI', 'WebSockets', 'Telnyx', 'OpenAI', 'Speech-to-Text', 'Redis', 'PostgreSQL', 'Stripe Connect'],
    description: 'Enterprise AI-native CRM and communication platform engineered as a next-generation competitor to GoHighLevel. Features autonomous AI phone agents, voice form fill, multi-channel messaging (Voice, WhatsApp, SMS, Email), automated invoice dispatching, and dynamic sales pipeline management.',
    noteLabel: 'Core Architecture',
    note: 'Engineered real-time Voice AI calling workflows, AI receptionist call transfers, automated invoice reminders, and WebSocket live transcripts.',
  },
  {
    title: 'Quranity',
    href: 'https://quranity.app/en',
    action: 'Open Live App',
    tech: ['LangChain', 'FAISS', 'FastAPI', 'OpenAI'],
    image: 'https://github.com/user-attachments/assets/b7fb680a-7cdd-42ab-aad3-a5d9ddbec8dd',
    description: 'Muslim AI that provides context-aware answers to spiritual questions using integrated AI and reliable source material.',
    noteLabel: 'Role',
    note: 'R&D lead responsible for system feasibility testing and cloud architecture.',
  },
  {
    title: 'AI Risk-Based Intake & Automation Platform',
    action: 'Production System',
    tech: ['AWS', 'FastAPI', 'OpenAI', 'WhatsApp', 'Telegram', 'Google Calendar', 'CI/CD'],
    image: 'https://github.com/user-attachments/assets/edc37193-c735-4845-81c9-856ec8df5d19',
    description: 'Production AI platform that processes WhatsApp and Outlook requests, analyzes text and images, detects missing information, classifies risk and routes work for automated or human-assisted action.',
    noteLabel: 'System scope',
    note: 'Multichannel intake, risk classification, scheduling and intelligent workflow routing.',
  },
  {
    title: 'Daily Storybook AI',
    href: 'https://github.com/fahiiim/Case-Study-of-Daily-Storybook-App/blob/main/AI%20Storybook%20%26%20Fitness%20Platform%20-%20Case%20Study.pdf',
    action: 'Read Case Study',
    status: 'Currently in Apple App Store TestFlight',
    tech: ['FastAPI', 'Microservices', 'AWS', 'PostgreSQL', 'Redis', 'Docker', 'ECS', 'SQS', 'S3', 'Bedrock', 'EC2', 'CI/CD'],
    image: 'https://github.com/user-attachments/assets/64078c44-6cc4-4f3e-a443-164164c23dc6',
    description: 'Scalable event-driven backend for an AI-powered fitness storybook platform built with FastAPI, PostgreSQL, Redis, Docker and AWS services.',
    noteLabel: 'Architecture',
    note: 'Heavy AI workloads were decoupled from the main API to eliminate timeouts and improve reliability.',
    featured: true,
  },
];

const personalProjects = [
  {
    title: 'ViolaShield - Smart Traffic Violation Detection',
    category: 'Computer Vision',
    context: 'Integrated Design Project',
    description: 'Best Innovation Award-winning traffic violation system using YOLOv8 for license plates, vehicle detection and non-helmet rider detection.',
    results: ['YOLOv8 detection pipeline', 'Automated license plate recognition', 'Automated fine and email workflow'],
    tech: ['PyTorch', 'YOLOv8', 'OpenAI API'],
    image: 'https://images.unsplash.com/photo-1713623311317-d3c43a4be4cf?w=900&auto=format&fit=crop&q=80',
    link: 'https://drive.google.com/file/d/1VOHJBoVYmbouGIb7So12CcpkfN3KCWNn/view',
    linkLabel: 'View Promo',
  },
  {
    title: 'Skin Cancer Classification with Swin Transformer & XAI',
    category: 'Medical AI Research',
    context: 'Thesis Work',
    description: 'Clinically guided explainable-AI framework achieving 96% accuracy for skin cancer classification.',
    results: ['96% classification accuracy', 'Swin Transformer architecture', 'Explainable clinical predictions'],
    tech: ['Swin Transformer', 'PyTorch', 'XAI'],
    image: 'https://images.unsplash.com/photo-1676312754401-d97fe43c2c4b?w=900&auto=format&fit=crop&q=80',
    link: 'https://github.com/fahiiim',
    linkLabel: 'View Source',
  },
  {
    title: 'Cattle Breed Classification & XAI',
    category: 'Computer Vision',
    context: 'Research Project',
    description: 'High-performance cattle breed classification with Grad-CAM, t-SNE/PCA and feature-level explainability.',
    results: ['95.19% classification accuracy', 'Grad-CAM visual explanations', 'Feature importance analysis'],
    tech: ['PyTorch', 'XAI', 'Keras'],
    image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=900&auto=format&fit=crop&q=80',
    link: 'https://github.com/fahiiim/Cattle-Breed-Classification-and-Enhance-Explainability-with-XAI/tree/main',
    linkLabel: 'View Source',
  },
  {
    title: 'Fine-Tuning Large Language Models',
    category: 'NLP Research',
    context: 'Research Project',
    description: 'Parameter-efficient LLM fine-tuning using LoRA and PEFT with a T5 model on the IMDB dataset.',
    results: ['90%+ evaluation accuracy', 'LoRA parameter-efficient tuning', 'Reproducible training workflow'],
    tech: ['Keras', 'OpenAI API', 'PyTorch'],
    image: llmFineTuningArchitecture,
    link: 'https://github.com/fahiiim/Large-Language-Model-Fine-Tuning',
    linkLabel: 'View Source',
  },
  {
    title: 'End-to-End Kidney Disease Classification',
    category: 'MLOps Pipeline',
    context: 'Production-Grade Workflow',
    description: 'Reproducible medical-image classification workflow with experiment tracking and dataset/model versioning.',
    results: ['MLflow experiment tracking', 'DVC data and model versioning', 'End-to-end evaluation workflow'],
    tech: ['MLflow', 'DVC', 'TensorFlow'],
    image: 'https://images.unsplash.com/photo-1559757175-053139280de2?w=900&auto=format&fit=crop&q=80',
    link: 'https://github.com/fahiiim/end-to-end-kidney-disease-classification-MLflow-DVC',
    linkLabel: 'View Source',
  },
];

export const ProjectsSection = ({ id = 'projects' }) => (
  <section id={id} className="border-b border-[var(--rule)] bg-[var(--paper)] py-20">
    <div>
      <header className="mb-12 max-w-3xl space-y-5">
        <p className="eyebrow">Selected work</p>
        <h2>Ideas made real.</h2>
        <p className="text-base leading-8 text-gray-600">Production systems built for real workflows, alongside independent research in computer vision, medical AI, language models, and MLOps.</p>
      </header>
      <div className="space-y-16">
        <section aria-labelledby="live-client-projects">
          <SubsectionHeading id="live-client-projects" title="Client projects" description="AI products and systems in production." />
          <div className="grid gap-7 lg:grid-cols-2">
            {liveProjects.map((project) => <LiveProjectCard key={project.title} project={project} />)}
          </div>
        </section>
        <section aria-labelledby="personal-projects">
          <SubsectionHeading id="personal-projects" title="Research & independent work" description="Exploration grounded in reproducible engineering." />
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {personalProjects.map((project) => <PersonalProjectCard key={project.title} project={project} />)}
          </div>
        </section>
      </div>
    </div>
  </section>
);

const SubsectionHeading = ({ id, title, description }) => (
  <div className="mb-7 flex flex-col justify-between gap-3 border-b border-[var(--rule)] pb-5 sm:flex-row sm:items-end">
    <h3 id={id} className="text-2xl">{title}</h3>
    <p className="text-sm text-gray-500">{description}</p>
  </div>
);

const TechnologyTags = ({ tech }) => (
  <div className="technology-tags" aria-label="Technologies used">
    {tech.map((item) => <span className="technology-tag" key={item}>{item}</span>)}
  </div>
);

const LiveProjectCard = ({ project }) => (
  <article className={'portfolio-card project-card' + (project.featured ? ' featured-project' : '')}>
    <div className="project-card-header">
      <div className="flex min-w-0 items-start gap-3">
        {project.logo && <img src={project.logo} alt="" className="h-10 w-10 shrink-0 border border-[var(--rule)] bg-white p-1" />}
        <div>
          {project.status && <p className="mb-2 text-xs text-gray-500">{project.status}</p>}
          <h4>{project.href ? <a href={project.href} target="_blank" rel="noreferrer">{project.title}</a> : project.title}</h4>
        </div>
      </div>
      {project.href
        ? <a className="project-action" href={project.href} target="_blank" rel="noreferrer">{project.action}<ExternalLink size={13} aria-hidden="true" /></a>
        : <span className="project-action">{project.action}</span>}
    </div>
    <div className="project-preview">
      <img src={project.image} alt={project.title + ' application preview'} loading="lazy" />
    </div>
    <div className="project-card-body">
      <p>{project.description}</p>
      <p className="project-note"><strong>{project.noteLabel}.</strong> {project.note}</p>
      <TechnologyTags tech={project.tech} />
    </div>
  </article>
);

const PersonalProjectCard = ({ project }) => (
  <article className="portfolio-card project-card">
    <div className="personal-project-image">
      <img src={project.image} alt="" loading="lazy" />
    </div>
    <div className="project-card-body">
      <span className="project-category">{project.category}</span>
      <h4>{project.title}</h4>
      <p>{project.description}</p>
      <ul className="project-results">
        {project.results.map((result) => <li key={result}><CheckCircle2 aria-hidden="true" /><span>{result}</span></li>)}
      </ul>
      <TechnologyTags tech={project.tech} />
      <div className="project-card-footer">
        <span className="text-xs text-gray-500">{project.context}</span>
        <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel}<ExternalLink size={13} aria-hidden="true" /></a>
      </div>
    </div>
  </article>
);

export default ProjectsSection;
