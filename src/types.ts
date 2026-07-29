export interface Course {
  id: string;
  title: string;
  category: 'Leadership' | 'HR & Compliance' | 'Technical' | 'Workshops' | 'University';
  badge: 'Self-paced' | 'Cohort' | 'Workshop' | 'Certification';
  description: string;
  duration: string;
  participants: number;
  rating: number;
  reviewsCount: number;
  level: 'Beginner' | 'Intermediate' | 'Executive' | 'All Levels';
  modulesCount: number;
  skills: string[];
  image: string;
  popular?: boolean;
}

export interface TrainingService {
  id: string;
  title: string;
  iconName: string;
  description: string;
  highlights: string[];
  audience: string;
  badge: string;
  activeLearners: number;
  color: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  tag: string;
}

export interface StatMetric {
  label: string;
  value: string;
  subtext: string;
  icon: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
  icon: string;
  detail: string;
}
