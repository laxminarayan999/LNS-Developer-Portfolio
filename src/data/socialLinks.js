import { personalInfo } from './personalInfo.js';

/**
 * All outbound social links live here and read their URLs from personalInfo.js.
 * If a profile URL is incorrect, fix it once in personalInfo.js.
 */
export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    handle: `@${personalInfo.github.username}`,
    url: personalInfo.github.url,
    icon: 'Github',
    accent: '#C084FC',
    description: 'Code, repositories, and open-source activity',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: `@${personalInfo.linkedin.username}`,
    url: personalInfo.linkedin.url,
    icon: 'Linkedin',
    accent: '#A855F7',
    description: 'Professional profile and connections',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: `@${personalInfo.instagram.username}`,
    url: personalInfo.instagram.url,
    icon: 'Instagram',
    accent: '#8B5CF6',
    description: 'Moments, updates, and creative side',
  },
];

export const emailLink = `mailto:${personalInfo.email}`;

export default socialLinks;
