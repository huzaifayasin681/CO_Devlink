export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  image?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Huzaifa Yasin',
    role: 'Full Stack Developer & Founder',
    bio: 'Expert in MERN stack with 5+ years of experience. Passionate about building scalable web applications and mentoring junior developers.',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'AWS', 'Next.js'],
    social: {
      github: 'https://github.com/huzaifayasin681',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
  },
  {
    id: '2',
    name: 'Sarah Ahmed',
    role: 'Frontend Developer',
    bio: 'Creative developer specializing in UI/UX implementation. Loves building beautiful and responsive interfaces with modern frameworks.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Next.js', 'Animation'],
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: '3',
    name: 'Ali Khan',
    role: 'Backend Developer',
    bio: 'Database architect and API specialist. Experienced in designing scalable backend systems and optimizing performance.',
    skills: ['Node.js', 'MongoDB', 'PostgreSQL', 'GraphQL', 'Docker', 'AWS'],
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: '4',
    name: 'Fatima Hassan',
    role: 'Mobile Developer',
    bio: 'Flutter and React Native specialist. Passionate about creating seamless mobile experiences across iOS and Android.',
    skills: ['Flutter', 'React Native', 'Dart', 'Firebase', 'iOS', 'Android'],
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    },
  },
];

export const companyValues = [
  {
    title: 'Innovation',
    description: 'We stay ahead of technology trends and implement cutting-edge solutions.',
  },
  {
    title: 'Quality',
    description: 'Excellence in every line of code and every project we deliver.',
  },
  {
    title: 'Collaboration',
    description: 'Strong teamwork and communication with clients and team members.',
  },
  {
    title: 'Integrity',
    description: 'Honest, transparent, and ethical in all our business dealings.',
  },
];
