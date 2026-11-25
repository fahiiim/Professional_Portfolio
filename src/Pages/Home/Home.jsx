import { Download, MapPin } from 'lucide-react';
import BrandIcon from '../../components/BrandIcon';
import { AboutSection } from '../About/About';
import { EducationSection } from '../Education/Education';
import { ExperienceSection } from '../Experience/Experience';
import { SkillsSection } from '../Skills/Skills';
import { ProjectsSection } from '../Projects/Projects';
import OpenSourceSection from '../NeuroGebra/NeuroGebra';
import { AchievementsSection } from '../Achievements/Achievements';
import { CertificatesSection } from '../Certificates/Certificates';
import { ContactSection } from '../Contact/Contact';

const technologies = [
  'PyTorch', 'TensorFlow', 'OpenAI', 'LangChain', 'FastAPI', 'AWS', 'Docker',
];

const Home = () => (
  <div className="home-page">
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-layout">
        <div>
          <p className="eyebrow">AI engineering · Research · Open source</p>
          <h1 id="hero-heading">Md. Fahim<br />Sarker <em>Mridul.</em></h1>
          <p className="hero-role">Mid-Level AI Engineer & Python Developer</p>
          <p className="hero-description">
            Turning complex ideas into dependable AI systems.
            I work across medical AI, language models, and computer vision,
            bringing research into the real world.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="classic-button classic-button--primary">Explore my work</a>
            <a href="#contact" className="classic-button classic-button--outline">Get in touch</a>
            <a href="https://docs.google.com/document/d/1_DIrIx7_BKSUnXhdq4olubCbC1QA5-dM1Ip3dDOM-Ho/edit?tab=t.0" target="_blank" rel="noopener noreferrer" className="text-link"><Download size={15} aria-hidden="true" />Download CV</a>
          </div>
          <div className="hero-note">
            <span><MapPin size={14} aria-hidden="true" />Dhaka, Bangladesh</span>
            <span>Currently at SparkTech Agency</span>
          </div>
        </div>
        <aside className="hero-aside" aria-label="Areas of practice">
          <p className="hero-aside-label">From concept to production</p>
          <h2>Thoughtful engineering.<br />Practical impact.</h2>
          <dl className="hero-focus">
            <div><dt>Intelligent systems</dt><dd>Generative AI, RAG & automation</dd></div>
            <div><dt>Applied research</dt><dd>Medical AI & explainable models</dd></div>
            <div><dt>Open knowledge</dt><dd>NeuroGebra, TypoFormer & technical handbooks</dd></div>
          </dl>
          <a className="text-link" href="#about">A little more about me</a>
        </aside>
      </div>
    </section>
    <section className="technology-strip" aria-label="Core technologies">
      <div className="technology-inner">
        <p className="technology-label">Tools of<br />the trade</p>
        <div className="technology-list">
          {technologies.map((label) => (
            <div className="technology-item" key={label}>
              <BrandIcon name={label} /><span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
    <AboutSection id="about" />
    <section className="impact-section" aria-label="Selected impact">
      <div>
        <div className="impact-grid">
          {[
            ['22+', 'Live applications published'],
            ['12,000+', 'NeuroGebra users worldwide'],
            ['96%', 'Clinical model accuracy'],
            ['<2s', 'RAG response latency'],
            ['6th', 'Worldwide, Rover Challenge'],
          ].map(([value, label]) => (
            <div className="impact-item" key={label}>
              <p className="impact-value">{value}</p><p className="impact-label">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <ExperienceSection id="experience" />
    <ProjectsSection id="projects" />
    <OpenSourceSection id="open-source" />
    <SkillsSection id="skills" />
    <EducationSection id="education" />
    <AchievementsSection id="achievements" />
    <CertificatesSection id="certificates" />
    <ContactSection id="contact" />
  </div>
);

export default Home;
