import {
  BrainCircuit,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Eye,
  Server,
  Workflow,
} from 'lucide-react';

const skillGroups = [
  {
    title: 'Languages & Developer Tools',
    icon: Code2,
    skills: [
      'Python', 'C++', 'Java', 'C', 'SQL',
      'Git', 'GitHub', 'Linux', 'Postman', 'Jupyter Notebook',
    ],
  },
  {
    title: 'Machine Learning & Deep Learning',
    icon: BrainCircuit,
    skills: [
      'PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn',
      'Pandas', 'NumPy', 'SciPy', 'Feature Engineering',
    ],
  },
  {
    title: 'Computer Vision & Explainability',
    icon: Eye,
    skills: [
      'OpenCV', 'YOLO', 'CNNs', 'Vision Transformers',
      'Swin Transformer', 'Image Segmentation',
      'Object Detection', 'XAI', 'Grad-CAM',
    ],
  },
  {
    title: 'Backend & API Engineering',
    icon: Server,
    skills: [
      'FastAPI', 'REST APIs', 'Pydantic', 'SQLAlchemy',
      'AsyncIO', 'Async / Concurrent Programming',
      'Microservices', 'PostgreSQL', 'Redis', 'Event-Driven Systems',
    ],
  },
  {
    title: 'Cloud & MLOps',
    icon: Cloud,
    skills: [
      'AWS EC2', 'AWS S3', 'AWS Lambda', 'AWS Textract',
      'AWS Bedrock', 'SageMaker', 'Google Cloud',
      'Docker', 'CI/CD', 'MLflow', 'Weights & Biases',
    ],
  },
  {
    title: 'Automation & Data Pipelines',
    icon: Workflow,
    skills: [
      'Workflow Automation', 'Web Scraping', 'Data Extraction',
      'OCR Pipelines', 'Document Processing', 'Speech-to-Text',
      'API Integration', 'AWS SQS', 'Logging', 'Observability',
    ],
  },
  {
    title: 'Data, Analytics & Monitoring',
    icon: ChartNoAxesCombined,
    skills: [
      'Matplotlib', 'Seaborn', 'Statistical Analysis',
      'Data Visualization', 'FAISS', 'Pinecone',
      'Jupyter', 'Google Colab', 'Kaggle', 'Grafana',
    ],
  },
];

const genAiSkills = [
  'LLMs',
  'RAG',
  'Agentic AI',
  'MCP',
  'LangChain',
  'Transformers',
  'PEFT',
  'LoRA',
  'OpenAI API',
  'Hugging Face',
  'Langfuse',
  'Sentiment Analysis',
  'Text Classification',
];

export const SkillsSection = ({ id = 'skills' }) => (
  <section id={id} className="border-b border-[var(--rule)] bg-[var(--paper)] py-20">
    <div>
      <header className="mb-12 max-w-3xl space-y-5">
        <p className="eyebrow">Skills & toolkit</p>
        <h2>Engineering across the AI stack.</h2>
        <p className="text-base leading-8 text-gray-600">From model experimentation to dependable production systems. My toolkit spans AI engineering, backend development, intelligent automation, and deployment.</p>
      </header>
      <div className="skills-feature mb-6 bg-[var(--ink)] p-7 sm:p-9">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-widest text-[#c4cfbf] uppercase">Core specialization</p>
            <h3 className="text-2xl">Generative AI & Intelligent Systems</h3>
          </div>
          <BrainCircuit className="h-8 w-8 shrink-0 text-[#c4cfbf]" strokeWidth={1.25} aria-hidden="true" />
        </div>
        <div className="flex flex-wrap gap-2">
          {genAiSkills.map((skill) => <span key={skill} className="rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-sm text-[#edf2e9]">{skill}</span>)}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map(({ title, icon: Icon, skills }) => (
          <article className="portfolio-card skills-group p-7" key={title}>
            <div className="mb-6 flex items-start justify-between gap-5">
              <h3>{title}</h3>
              <Icon className="h-5 w-5 shrink-0 text-[var(--matcha-600)]" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
