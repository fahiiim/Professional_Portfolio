import {
  SiAmazonwebservices, SiDocker, SiFacebook, SiFastapi, SiGithub,
  SiHackerrank, SiInstagram, SiKaggle, SiKubernetes, SiLangchain,
  SiLinkedin, SiOpenai, SiPytorch, SiTensorflow, SiWhatsapp,
} from 'react-icons/si';

const brands = {
  AWS: { icon: SiAmazonwebservices, color: '#FF9900' },
  Docker: { icon: SiDocker, color: '#2496ED' },
  Facebook: { icon: SiFacebook, color: '#1877F2' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  GitHub: { icon: SiGithub, color: '#24292E' },
  HackerRank: { icon: SiHackerrank, color: '#2EC866' },
  Instagram: { icon: SiInstagram, color: '#E4405F' },
  Kaggle: { icon: SiKaggle, color: '#20BEFF' },
  Kubernetes: { icon: SiKubernetes, color: '#326CE5' },
  LangChain: { icon: SiLangchain, color: '#1C3C3C' },
  LinkedIn: { icon: SiLinkedin, color: '#0A66C2' },
  OpenAI: { icon: SiOpenai, color: '#000000' },
  PyTorch: { icon: SiPytorch, color: '#EE4C2C' },
  TensorFlow: { icon: SiTensorflow, color: '#FF6F00' },
  WhatsApp: { icon: SiWhatsapp, color: '#25D366' },
};

export default function BrandIcon({ name, size = 20, className }) {
  const { icon: Icon, color } = brands[name];
  return <Icon size={size} className={className} style={{ color }} aria-hidden="true" />;
}
