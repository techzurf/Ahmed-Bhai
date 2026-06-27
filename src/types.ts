export type TabType = 'home' | 'services' | 'community' | 'events' | 'profile';

export interface User {
  name: string;
  role: string;
  avatar: string;
  memberId: string;
  volunteerLevel: string;
  serviceHours: number;
  eventsJoined: number;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface FeedPost {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  attendees: number;
}
