export const GOOGLE_FORM_URL = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || 'https://forms.google.com/';

export const INSTAGRAM_URL = 'https://instagram.com/';

export const COLORS = {
  bg: '#FAF9F6',
  skyBlue: '#DCEEFF',
  softMint: '#DFF7F2',
  coral: '#FF7A59',
  sunset: '#FFC857',
  text: '#222222',
};

export const BENEFITS = [
  {
    title: 'Certificate',
    description: 'Earn a recognized certificate upon completion',
    icon: '📜',
  },
  {
    title: 'Portfolio Project',
    description: 'Build a real-world AI chatbot project for your portfolio',
    icon: '🎯',
  },
  {
    title: 'Industry Experience',
    description: 'Learn from industry professionals and best practices',
    icon: '💼',
  },
  {
    title: 'AI Development Skills',
    description: 'Master AI development from fundamentals to deployment',
    icon: '⚡',
  },
  {
    title: 'Networking Opportunities',
    description: 'Connect with fellow developers, mentors, and industry leaders',
    icon: '🤝',
  },
  {
    title: 'Best Project Awards',
    description: 'Compete and win recognition for outstanding projects',
    icon: '🏆',
  },
];

export const WHY_JOIN = [
  {
    title: 'Build Real Projects',
    description: 'Go beyond theory and create functional AI applications from day one',
  },
  {
    title: 'Learn Industry-Relevant Skills',
    description: 'Master skills that are in high demand in the tech industry',
  },
  {
    title: 'Understand AI Beyond Vibe Coding',
    description: 'Develop logical thinking and proper AI implementation strategies',
  },
  {
    title: 'Create Your First AI Chatbot',
    description: 'Build and deploy a chatbot using Hugging Face and modern frameworks',
  },
  {
    title: 'Develop Logical Thinking',
    description: 'Train your mind to approach problems systematically and analytically',
  },
];

export const TIMELINE_STEPS = [
  {
    phase: 'FasTalk Webinar',
    title: 'Foundation & Mindset',
    description: 'Understand AI principles and logical thinking fundamentals',
  },
  {
    phase: 'Day 1',
    title: 'AI & LLM Fundamentals',
    description: 'Explore artificial intelligence and large language models',
  },
  {
    phase: 'Day 2',
    title: 'Prompt Engineering',
    description: 'Master the art of crafting effective prompts for AI',
  },
  {
    phase: 'Day 3',
    title: 'Chatbot Development',
    description: 'Build your first AI-powered chatbot using Hugging Face',
  },
  {
    phase: 'Day 4',
    title: 'Cloud Deployment',
    description: 'Deploy your application to production',
  },
  {
    phase: 'Day 5',
    title: 'Demo Day',
    description: 'Showcase your project and celebrate your achievement',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is FASTERA?',
    answer:
      'FASTERA 2026 is a comprehensive technology program designed to bridge logical thinking and AI implementation. It consists of webinars (FasTalk) and a hands-on bootcamp (FasTech) where you can learn AI development from fundamentals to real-world deployment.',
  },
  {
    question: 'Do I need prior coding experience?',
    answer:
      'While basic programming knowledge is helpful, our program is designed to be accessible to learners at all levels. We start with fundamentals and progressively build up your skills.',
  },
  {
    question: 'What will I learn in FasTech?',
    answer:
      'In FasTech, you will learn AI fundamentals, prompt engineering, hands-on chatbot development using Hugging Face, cloud deployment strategies, and participate in a Demo Day where you showcase your project.',
  },
  {
    question: 'Is there a certificate?',
    answer:
      'Yes! Upon completion, you will receive a recognized certificate that validates your skills in AI development and logical thinking.',
  },
  {
    question: 'What is the time commitment?',
    answer:
      'FasTalk is a webinar that can fit into your schedule. FasTech is a 5-day intensive bootcamp. Exact dates and times will be provided upon registration.',
  },
  {
    question: 'Can I join both FasTalk and FasTech?',
    answer:
      'Absolutely! We encourage participants to join both programs for a comprehensive learning experience. FasTalk provides the theoretical foundation, while FasTech offers hands-on practical skills.',
  },
];

export const TRACK_DETAILS = {
  fastalk: {
    title: 'FasTalk',
    type: 'Webinar',
    description: 'Foundational understanding of AI and logical thinking',
    items: [
      'Industry insights and real-world applications',
      'AI awareness and fundamentals',
      'Logical thinking principles',
      'Q&A with industry experts',
    ],
  },
  fastech: {
    title: 'FasTech',
    type: 'Bootcamp',
    description: 'Hands-on AI development and implementation',
    items: [
      'Hands-on AI chatbot development',
      'Using Hugging Face and modern frameworks',
      'Project-based learning approach',
      'Live Demo Day showcase',
    ],
  },
};
