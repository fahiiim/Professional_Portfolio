import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, Copy, Check, MapPin } from 'lucide-react';
import BrandIcon from '../../components/BrandIcon';

const emailAddress = 'fahimsarker0805@gmail.com';
const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/fahim153' },
  { name: 'GitHub', href: 'https://github.com/fahiiim' },
  { name: 'Kaggle', href: 'https://kaggle.com/fahimsarker' },
  { name: 'Facebook', href: 'https://www.facebook.com/FahimSarkerMridul' },
  { name: 'Instagram', href: 'https://www.instagram.com/fahimerican' },
];

export const ContactSection = ({ id = 'contact' }) => {
  const [copyStatus, setCopyStatus] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopyEmail = async () => {
    clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Please select and copy the email address above.');
    }
    timerRef.current = setTimeout(() => setCopyStatus(''), 3000);
  };

  return (
    <section id={id} className="border-b border-[var(--rule)] bg-[var(--paper)] py-20">
      <div className="contact-layout">
        <div className="contact-intro">
          <p className="eyebrow">Get in touch</p>
          <h2>Good work starts<br />with a conversation.</h2>
          <p>
            Have a project in mind, a research question, or an opportunity to
            collaborate? I’d love to hear what you’re working on.
          </p>
          <div className="availability"><span aria-hidden="true" />Open to AI engineering roles & collaborations</div>
        </div>
        <div className="portfolio-card contact-panel">
          <h3>Let’s build something meaningful.</h3>
          <a className="contact-email" href={'mailto:' + emailAddress}>{emailAddress}</a>
          <div className="contact-actions">
            <a className="classic-button classic-button--primary" href={'mailto:' + emailAddress}><Mail size={16} aria-hidden="true" />Send an email</a>
            <button type="button" className="classic-button classic-button--outline" onClick={handleCopyEmail}>
              {copyStatus === 'Email address copied.' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copyStatus === 'Email address copied.' ? 'Copied' : 'Copy email'}
            </button>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
          <div className="contact-details">
            <div><Phone aria-hidden="true" /><a href="tel:+8801400530058">+880 1400 530 058</a><a href="https://wa.me/8801400530058" target="_blank" rel="noreferrer" className="text-link"><BrandIcon name="WhatsApp" size={16} />WhatsApp</a></div>
            <div><MapPin aria-hidden="true" /><span>Dhaka, Bangladesh · UTC+6</span></div>
          </div>
          <div className="social-links" aria-label="Social profiles">
            {socialLinks.map(({ name, href }) => <a key={name} href={href} target="_blank" rel="noreferrer"><BrandIcon name={name} size={16} />{name}</a>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
