import { Plan, Testimonial, User, ActivityLog } from './types';

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    period: '/mo',
    features: ['Basic Analytics', 'Up to 5 Users', 'Email Support', 'Basic Reporting'],
  },
  {
    id: 'pro',
    name: 'Professional',
    price: '$99',
    period: '/mo',
    features: ['Advanced Analytics', 'Up to 20 Users', 'Priority Support', 'Custom Reports', 'API Access'],
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: ['Unlimited Users', 'Dedicated Account Manager', 'SLA', 'On-premise Deployment', 'Audit Logs'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'CFO',
    company: 'TechFlow',
    quote: 'Optivest totally transformed how we manage our internal expenses. The dashboard is intuitive and powerful.',
    avatar: 'https://picsum.photos/100/100?random=1',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Founder',
    company: 'StartUp Inc',
    quote: 'Best investment we made this year. The ROI was visible within the first month of usage.',
    avatar: 'https://picsum.photos/100/100?random=2',
  },
  {
    id: '3',
    name: 'Jessica Lee',
    role: 'Director',
    company: 'Global Solutions',
    quote: 'Security is our top priority, and Optivest delivers enterprise-grade protection effortlessly.',
    avatar: 'https://picsum.photos/100/100?random=3',
  },
  {
    id: '4',
    name: 'David Wilson',
    role: 'CTO',
    company: 'NextGen Systems',
    quote: 'The API integration is flawless. We were able to sync our existing databases in less than an hour.',
    avatar: 'https://picsum.photos/100/100?random=4',
  },
  {
    id: '5',
    name: 'Emily Zhang',
    role: 'Product Manager',
    company: 'Creative Labs',
    quote: 'Our team loves the user interface. It is clean, responsive, and makes financial planning actually fun.',
    avatar: 'https://picsum.photos/100/100?random=5',
  },
  {
    id: '6',
    name: 'Robert Fox',
    role: 'VP of Operations',
    company: 'Logistics Pro',
    quote: 'The automated reporting feature alone saves us 20 hours a week. Highly recommended for scaling teams.',
    avatar: 'https://picsum.photos/100/100?random=6',
  },
];

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', lastActive: '2 mins ago' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Inactive', lastActive: '2 days ago' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Editor', status: 'Active', lastActive: '1 hour ago' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', role: 'User', status: 'Pending', lastActive: 'Never' },
  { id: '5', name: 'Evan Wright', email: 'evan@example.com', role: 'User', status: 'Active', lastActive: '5 mins ago' },
  { id: '6', name: 'Fiona Gallagher', email: 'fiona@example.com', role: 'Editor', status: 'Active', lastActive: '3 hours ago' },
  { id: '7', name: 'George Miller', email: 'george@example.com', role: 'User', status: 'Inactive', lastActive: '1 week ago' },
];

export const RECENT_ACTIVITIES: ActivityLog[] = [
  { id: '1', action: 'New user registered', user: 'Alice Johnson', timestamp: '10:42 AM', type: 'success' },
  { id: '2', action: 'Failed login attempt', user: 'Unknown IP', timestamp: '09:15 AM', type: 'warning' },
  { id: '3', action: 'Subscription upgraded', user: 'StartUp Inc', timestamp: 'Yesterday', type: 'success' },
  { id: '4', action: 'System maintenance', user: 'System', timestamp: 'Yesterday', type: 'info' },
  { id: '5', action: 'Database backup failed', user: 'System', timestamp: '2 days ago', type: 'error' },
];

export const FAQS = [
  { question: "Is there a free trial?", answer: "Yes, we offer a 14-day free trial for all plans. No credit card required." },
  { question: "Can I change plans anytime?", answer: "Absolutely. You can upgrade or downgrade your plan from the dashboard at any time." },
  { question: "How secure is my data?", answer: "We use bank-grade AES-256 encryption and follow strict compliance certifications including SOC 2." },
  { question: "Do you offer enterprise support?", answer: "Yes, our Enterprise plan includes a dedicated account manager and 24/7 priority support." },
];