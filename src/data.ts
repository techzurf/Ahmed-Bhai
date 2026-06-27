import { Activity, Event, FeedPost, Service, User } from './types';

const ahmedImage = 'https://res.cloudinary.com/dv16a8l1l/image/upload/v1782547740/WhatsApp_Image_2026-06-04_at_12.58.27_abgfzj.jpg';

export const currentUser: User = {
  name: 'Ahmed',
  role: 'Community Leader',
  avatar: ahmedImage,
  memberId: 'ACC-2024-001',
  volunteerLevel: 'Gold',
  serviceHours: 1240,
  eventsJoined: 45,
};

export const quickStats = [
  { label: 'Volunteers', value: '12.5k+' },
  { label: 'Blood Donors', value: '8,400' },
  { label: 'Families Helped', value: '45k+' },
  { label: 'Events', value: '320' },
];

export const recentActivities: Activity[] = [
  {
    id: '1',
    title: 'Winter Relief Distribution',
    date: 'Dec 15, 2024',
    description: 'Distributed warm clothes and blankets to 500+ families in the northern district.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80',
  },
  {
    id: '2',
    title: 'Free Medical Camp',
    date: 'Nov 28, 2024',
    description: 'Provided free checkups and medicines to rural communities.',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80',
  },
];

export const services: Service[] = [
  { id: '1', title: 'Blood Donation', description: 'Find donors or request blood urgently', iconName: 'Droplet' },
  { id: '2', title: 'Medical Help', description: 'Financial support for treatments', iconName: 'HeartPulse' },
  { id: '3', title: 'Scholarship', description: 'Educational support for students', iconName: 'GraduationCap' },
  { id: '4', title: 'Food Support', description: 'Monthly ration for needy families', iconName: 'Utensils' },
  { id: '5', title: 'Women Welfare', description: 'Empowerment and skill development', iconName: 'Users' },
  { id: '6', title: 'Orphan Support', description: 'Education and living expenses', iconName: 'Baby' },
  { id: '7', title: 'Emergency Relief', description: 'Disaster response and aid', iconName: 'Siren' },
  { id: '8', title: 'Community Assistance', description: 'General help and support', iconName: 'Handshake' },
];

export const feedPosts: FeedPost[] = [
  {
    id: '1',
    author: { name: 'Ahmed', avatar: currentUser.avatar },
    time: '2 hours ago',
    content: 'Alhamdulillah, we successfully completed the monthly ration distribution today. Thank you to all the volunteers who made this possible. Together we are stronger.',
    image: 'https://images.unsplash.com/photo-1593113514619-a9a2a912bb6c?w=800&q=80',
    likes: 452,
    comments: 89,
  },
  {
    id: '2',
    author: { name: 'Ahmed', avatar: currentUser.avatar },
    time: '1 day ago',
    content: 'Our upcoming blood donation drive needs your support. If you are eligible, please register. Every drop counts and can save a life.',
    likes: 312,
    comments: 45,
  },
];

export const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'Mega Blood Donation Camp',
    date: 'Saturday, 10:00 AM',
    location: 'Central Community Center',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&q=80',
    attendees: 128,
  },
  {
    id: '2',
    title: 'Youth Leadership Workshop',
    date: 'Sunday, 2:00 PM',
    location: 'Main Library Auditorium',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=800&q=80',
    attendees: 56,
  },
];
