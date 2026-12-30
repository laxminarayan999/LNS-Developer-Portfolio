/**
 * PROJECTS CONFIGURATION
 * -----------------------
 * Technology tags, repository URLs, and live demo URLs below are intentionally
 * editable placeholders. Fill them in ONLY with technologies and links that
 * match your actual implementation — avoid claiming unverified stacks.
 */
import { assetPath } from '../utils/assetPath.js';

export const projects = [
  {
    id: 'attendance-management-system',
    name: 'Attendance Management System',
    category: 'Software Project',
    description:
      'A software project designed to simplify attendance recording and management. It aims to organize student attendance records, reduce manual work, and make attendance information easier to access.',
    thumbnail: assetPath('images/attendance-system.svg'),
    // Placeholder tags — replace with the actual technologies used in your project.
    technologies: ['Technology: add yours', 'Database: add yours', 'Platform: add yours'],
    githubUrl: '', // e.g. 'https://github.com/laxminarayan999/attendance-management-system'
    liveUrl: '', // e.g. 'https://your-demo-url.example'
    // Only claim features that are actually implemented in your project.
    features: [
      'Student records',
      'Attendance marking',
      'Attendance reports',
      'Record management',
      'Attendance history',
    ],
    featured: true,
    note: 'Feature list and technology stack are editable placeholders in src/data/projects.js. Update them to match your finished implementation.',
  },
  {
    id: 'refund-processing-system',
    name: 'Refund Processing System',
    category: 'Software Project',
    description:
      'A software project focused on organizing and managing refund requests through a structured processing workflow. It aims to make refund tracking and record management more convenient.',
    thumbnail: assetPath('images/refund-system.svg'),
    // Placeholder tags — replace with the actual technologies used in your project.
    technologies: ['Technology: add yours', 'Database: add yours', 'Platform: add yours'],
    githubUrl: '', // e.g. 'https://github.com/laxminarayan999/refund_assignment'
    liveUrl: '', // e.g. 'https://your-demo-url.example'
    features: [
      'Refund request records',
      'Request status tracking',
      'Refund information management',
      'Processing history',
      'Search and filtering',
    ],
    featured: true,
    note: 'Feature list and technology stack are editable placeholders in src/data/projects.js. Update them to match your finished implementation.',
  },
];

export const projectCategories = ['All', 'Software Project'];

export default projects;
