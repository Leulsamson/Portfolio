import {
  faGithub,
  faLinkedin,
  faReact,
  faTelegram,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';
import {
  faAward,
  faBrain,
  faCertificate,
  faCode,
  faDatabase,
  faEnvelope,
  faFileLines,
  faGraduationCap,
  faPhone,
  faServer,
} from '@fortawesome/free-solid-svg-icons';
import data from './portfolio-data.json';

const ICON_MAP = {
  react: faReact,
  server: faServer,
  database: faDatabase,
  brain: faBrain,
  code: faCode,
  file: faFileLines,
  certificate: faCertificate,
  award: faAward,
  graduation: faGraduationCap,
};

export const navigation = data.navigation;
export const intro = data.intro;
export const projects = data.projects;
export const techStack = data.techStack;
export const endorsements = data.endorsements;
export const SEO = data.SEO;

export const flipCapabilities = {
  ...data.flipCapabilities,
  cards: data.flipCapabilities.cards.map((card) => ({
    ...card,
    icon: ICON_MAP[card.iconName] || faCode,
  })),
};

export const credentials = {
  ...data.credentials,
  items: data.credentials.items.map((item) => ({
    ...item,
    icon: ICON_MAP[item.iconName] || faFileLines,
  })),
};

export const contact = {
  ...data.contact,
  buttons: [
    {
      title: data.contact.email,
      link: `mailto:${data.contact.email}`,
      icon: faEnvelope,
    },
    {
      title: 'GitHub',
      link: 'https://github.com/Leulsamson/',
      icon: faGithub,
    },
    {
      title: 'LinkedIn',
      link: 'https://www.linkedin.com/in/leul-samson-6373b8319/',
      icon: faLinkedin,
    },
    {
      title: 'X',
      link: 'https://x.com/LeulSamson26569',
      icon: faTwitter,
    },
    {
      title: 'Telegram',
      link: 'https://t.me/Leulsamsss',
      icon: faTelegram,
    },
    {
      title: 'Call',
      link: `tel:${data.contact.phone.replace(/\s+/g, '')}`,
      icon: faPhone,
    },
  ],
};

export const links = {
  ...data.links,
  cards: [
    {
      title: 'My GitHub',
      link: 'https://github.com/Leulsamson/',
      icon: faGithub,
    },
    {
      title: `Email: ${data.contact.email}`,
      link: `mailto:${data.contact.email}`,
      icon: faEnvelope,
    },
    {
      title: 'LinkedIn',
      link: 'https://www.linkedin.com/in/leul-samson-6373b8319/',
      icon: faLinkedin,
    },
    {
      title: 'X',
      link: 'https://x.com/LeulSamson26569',
      icon: faTwitter,
    },
    {
      title: 'Telegram',
      link: 'https://t.me/Leulsamsss',
      icon: faTelegram,
    },
    {
      title: `Call: ${data.contact.phone}`,
      link: `tel:${data.contact.phone.replace(/\s+/g, '')}`,
      icon: faPhone,
    },
  ],
};
