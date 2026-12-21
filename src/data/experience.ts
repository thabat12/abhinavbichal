// Work experience — newest first. Shown on the home page and the About page.
import type { ImageMetadata } from 'astro';
import mowApp from '../assets/experience/mow-app-pages.png';
import scholasticianPress from '../assets/experience/scholastician-press.png';
import bitfinance from '../assets/projects/bitfinance.png';

export interface Experience {
  role: string;
  org: string;
  detail?: string;
  location: string;
  dates: string;
  description: string;
  media?: { img: ImageMetadata; alt: string; url?: string }[];
}

export const experience: Experience[] = [
  {
    role: 'NLP Research Assistant',
    org: 'UT Austin',
    detail: 'Department of Linguistics',
    location: 'Austin, TX',
    dates: 'Jun 2024 – Present',
    description:
      'Accelerating medical research by enabling medical literature mining and document classification with Llama 3-8B. Implemented LoRA fine-tuning that boosted BLEU score by 10%, reaching a ~0.9 ROC score.',
  },
  {
    role: 'Founder / Developer',
    org: 'BitFinance',
    detail: 'Educational fintech app',
    location: 'Plano, TX',
    dates: 'Jun 2024 – Present',
    description:
      'Building a personal finance app that teaches fundamental financial concepts simply. Integrated with Plaid so users can track expenses and income across thousands of institutions; working on on-device AI for personalized insights. 8k+ lines of code and 6+ months of planning and research.',
    media: [{ img: bitfinance, alt: 'BitFinance app screens', url: 'https://github.com/thabat12/financetracker' }],
  },
  {
    role: 'Software Engineering Intern',
    org: 'Capital One',
    detail: 'IDEAL Data Pipelines team',
    location: 'Austin, TX',
    dates: 'Jun 2023 – Aug 2023',
    description:
      'Augmented the IDEAL data pipeline with a microservice to analyze and predict user traffic flow. Optimized SQL queries handling 100k+ daily transactions. Deployed to production and used by the Auto Finance team.',
  },
  {
    role: 'App Developer',
    org: 'Meals on Wheels Central Texas',
    detail: 'React Native & Oracle SQL',
    location: 'Austin, TX',
    dates: 'Jun 2023 – Aug 2023',
    description:
      'Connected 5,000+ senior Austin residents with volunteer food-delivery drivers through the MOW app, moving MOW from paper-based logging to a fully digital system.',
    media: [{ img: mowApp, alt: 'Meals on Wheels app pages' }],
  },
  {
    role: 'Co-Founder',
    org: 'Scholastician',
    detail: 'React & Firebase',
    location: 'DFW Area',
    dates: 'Jun 2021 – Aug 2022',
    description:
      'Ran a student-volunteer tutoring program connecting 500+ students in the DFW metroplex with free tutoring. Built the entire frontend for tutor–student matching.',
    media: [
      {
        img: scholasticianPress,
        alt: 'Press feature on Scholastician',
        url: 'https://starlocalmedia.com/friscoenterprise/these-frisco-isd-students-want-to-level-the-sat-playing-field/article_580e5700-ec73-11ea-8611-6f6dc9357cc4.html',
      },
    ],
  },
];

export const education = [
  { degree: 'M.S. Computer Science', school: 'The University of Texas at Austin', dates: '2025 – 2026' },
  { degree: 'B.S. Computer Science', school: 'The University of Texas at Austin', dates: '2023 – 2025' },
  { degree: 'B.S. Computational Biology', school: 'The University of Texas at Austin', dates: '2021 – 2025' },
];

export const skills = [
  'Python', 'AWS', 'TypeScript / JavaScript', 'Java', 'C / C++', 'Docker', 'TensorFlow / PyTorch', 'SQL',
];
