/**
 * Skills configuration — add, remove, or edit entries freely.
 * Level represents learning/working familiarity, NOT expert-level mastery.
 * status: 'learning' | 'exploring' | 'working'
 */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for logic, scripting, and application development',
    icon: 'Code2',
    skills: [
      {
        name: 'Python',
        icon: 'Terminal',
        status: 'working',
        description: 'Primary language for scripting, data analysis, and software projects.',
      },
      {
        name: 'C++',
        icon: 'Cpu',
        status: 'working',
        description: 'Object-oriented programming, data structures, and problem solving.',
      },
      {
        name: 'Java',
        icon: 'Coffee',
        status: 'learning',
        description: 'Object-oriented application fundamentals and core syntax.',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Storing, organizing, and querying structured information',
    icon: 'Database',
    skills: [
      {
        name: 'SQL',
        icon: 'Table2',
        status: 'working',
        description: 'Writing queries to retrieve, filter, and manage relational data.',
      },
      {
        name: 'Database Management',
        icon: 'HardDrive',
        status: 'learning',
        description: 'Understanding tables, relationships, schemas, and data integrity.',
      },
      {
        name: 'Query Writing',
        icon: 'Search',
        status: 'working',
        description: 'Building effective SELECT, JOIN, and aggregation queries.',
      },
    ],
  },
  {
    id: 'python-libraries',
    title: 'Python Data Science Libraries',
    subtitle: 'Libraries I use and explore while learning data workflows',
    icon: 'Library',
    skills: [
      {
        name: 'NumPy',
        icon: 'Sigma',
        status: 'working',
        description: 'Numerical arrays, vectorized operations, and matrix basics.',
      },
      {
        name: 'Pandas',
        icon: 'Table',
        status: 'working',
        description: 'DataFrames, cleaning, transformation, and exploratory analysis.',
      },
      {
        name: 'Matplotlib',
        icon: 'BarChart3',
        status: 'working',
        description: 'Creating line, bar, and distribution plots for data exploration.',
      },
      {
        name: 'Seaborn',
        icon: 'LineChart',
        status: 'learning',
        description: 'Statistical visualizations and attractive plot themes.',
      },
      {
        name: 'Scikit-learn',
        icon: 'BrainCircuit',
        status: 'learning',
        description: 'Foundational machine learning workflows and model evaluation.',
      },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Concepts and hands-on practices across the data pipeline',
    icon: 'Sparkles',
    skills: [
      {
        name: 'Data Cleaning',
        icon: 'Brush',
        status: 'working',
        description: 'Handling missing values, duplicates, and inconsistent entries.',
      },
      {
        name: 'Data Preprocessing',
        icon: 'SlidersHorizontal',
        status: 'working',
        description: 'Formatting, encoding, scaling, and preparing datasets.',
      },
      {
        name: 'Exploratory Data Analysis (EDA)',
        icon: 'SearchCheck',
        status: 'working',
        description: 'Asking questions of data and summarizing key patterns.',
      },
      {
        name: 'Data Visualization',
        icon: 'PieChart',
        status: 'working',
        description: 'Communicating findings clearly through charts and plots.',
      },
      {
        name: 'Statistical Analysis',
        icon: 'Sigma',
        status: 'learning',
        description: 'Descriptive statistics, distributions, and relationships.',
      },
      {
        name: 'Machine Learning Fundamentals',
        icon: 'Brain',
        status: 'learning',
        description: 'Supervised learning concepts, training, and evaluation basics.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Everyday tools for writing, versioning, and shipping code',
    icon: 'Wrench',
    skills: [
      {
        name: 'Git',
        icon: 'GitBranch',
        status: 'working',
        description: 'Version control, commits, branches, and collaboration basics.',
      },
      {
        name: 'GitHub',
        icon: 'Github',
        status: 'working',
        description: 'Hosting repositories, profiles, and project collaboration.',
      },
      {
        name: 'VS Code',
        icon: 'Code',
        status: 'working',
        description: 'Primary editor for coding, debugging, and extensions.',
      },
      {
        name: 'Jupyter Notebook',
        icon: 'NotebookPen',
        status: 'working',
        description: 'Interactive Python experiments and data analysis notebooks.',
      },
    ],
  },
];

export const statusLabels = {
  working: 'Practicing',
  learning: 'Learning',
  exploring: 'Exploring',
};

export default skillCategories;
