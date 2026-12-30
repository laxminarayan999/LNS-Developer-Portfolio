/**
 * SINGLE SOURCE OF TRUTH FOR PERSONAL INFORMATION
 * Edit values here to update every page, terminal, footer, and configuration.
 */
import { assetPath } from '../utils/assetPath.js';

export const personalInfo = {
  fullName: 'Laxmi Narayan Sahu',
  brandName: 'LNS',
  professionalTitle: 'Aspiring Developer | Data Science Learner | BCA Student',
  tagline: 'Turning curiosity into code and data into insights.',
  heroGreeting: "HELLO, I'M",
  heroName: 'LAXMI NARAYAN SAHU',
  heroSubtitle: 'Aspiring Developer | Data Science Learner',
  typingRoles: [
    'Python Developer',
    'Data Science Learner',
    'BCA Student',
    'Programmer',
    'Technology Enthusiast',
  ],
  introduction:
    "I'm Laxmi Narayan Sahu, a BCA third-year student at Shri Shankaracharya Professional University, Bhilai. I'm passionate about programming, technology, and data science. I enjoy working with Python, exploring data analysis libraries, and building practical software projects. I'm continuously learning new technologies and improving my skills to create meaningful digital solutions.",
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    year: '3rd Year',
    status: 'Currently Studying',
    university: 'Shri Shankaracharya Professional University',
    city: 'Bhilai',
    state: 'Chhattisgarh',
    country: 'India',
    academicInterests: [
      'Programming',
      'Data Science',
      'Python',
      'Databases',
      'Software Development',
    ],
  },
  learningFocus: [
    'Data Science',
    'Python Programming',
    'Data Analysis',
    'Machine Learning fundamentals',
    'Software Development',
  ],
  email: 'laxminarayansahu059@gmail.com',
  github: {
    username: 'laxminarayan999',
    url: 'https://github.com/laxminarayan999',
    apiUrl: 'https://api.github.com/users/laxminarayan999',
  },
  linkedin: {
    username: 'laxminarayan999',
    url: 'https://www.linkedin.com/in/laxminarayan999',
  },
  instagram: {
    username: 'laxminarayan999',
    url: 'https://www.instagram.com/laxminarayan999',
  },
  profileImage: assetPath('images/profile-placeholder.svg'),
  location: 'Bhilai, Chhattisgarh, India',
};

export default personalInfo;
