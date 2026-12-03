import { INewsItem } from './INewsItem';

import quarterlyImage from './newsImages/quarterly.jpg';
import workplaceImage from './newsImages/workplace.jpg';
import engineeringImage from './newsImages/engineering.jpg';
import volunteeringImage from './newsImages/volunteering.jpg';
import searchImage from './newsImages/search.jpg';
import accessibilityImage from './newsImages/accessibility.jpg';

const mockNewsImages: Record<string, string> = {
  'news-finance': quarterlyImage,
  'news-office': workplaceImage,
  'news-code': engineeringImage,
  'news-people': volunteeringImage,
  'news-search': searchImage,
  'news-a11y': accessibilityImage,
  'news-security': searchImage,
  'news-green': volunteeringImage,
  'news-health': accessibilityImage
};
const img = (seed: string): string => mockNewsImages[seed] || workplaceImage;
const daysAgo = (d: number): Date => new Date(Date.now() - d * 86400000);

export const MOCK_NEWS: INewsItem[] = [
  { id: 1, title: 'Quarterly results exceed expectations as cloud growth accelerates', excerpt: 'Revenue climbed across every region this quarter, driven by strong adoption of our collaboration platform and a record number of enterprise renewals.', url: '#', imageUrl: img('news-finance'), category: 'Company', author: 'Laura Chen', published: daysAgo(0), featured: true, readingMinutes: 4 },
  { id: 2, title: 'New hybrid work hub opens in the city centre', excerpt: 'The redesigned space pairs focus rooms and collaboration studios with bookable desks, a community café and a rooftop terrace for informal meetings.', url: '#', imageUrl: img('news-office'), category: 'Workplace', author: 'Tomas Petrauskas', published: daysAgo(1), featured: true, readingMinutes: 3 },
  { id: 3, title: 'Engineering blog: how we cut page load times by 60 percent', excerpt: 'A deep dive into bundle splitting, image optimisation and edge caching — and the small changes that made the biggest difference for readers.', url: '#', imageUrl: img('news-code'), category: 'Engineering', author: 'Priya Nair', published: daysAgo(2), featured: false, readingMinutes: 6 },
  { id: 4, title: 'Volunteering week: 1,200 hours given back to local projects', excerpt: 'Teams partnered with schools, food banks and beach clean-up crews. See the photo story and sign up for the next round of community projects.', url: '#', imageUrl: img('news-people'), category: 'People', author: 'Jonas Kazlauskas', published: daysAgo(3), featured: false, readingMinutes: 3 },
  { id: 5, title: 'Product update: smarter search arrives for everyone', excerpt: 'Search now understands natural language questions and surfaces people, files and news together. Rollout reaches all tenants this month.', url: '#', imageUrl: img('news-search'), category: 'Product', author: 'Marta Alvarez', published: daysAgo(4), featured: true, readingMinutes: 5 },
  { id: 6, title: 'Meet the team behind our accessibility push', excerpt: 'From keyboard-first design reviews to captioning every town hall — the people making our tools work for everybody, every day.', url: '#', imageUrl: img('news-a11y'), category: 'People', author: 'David Osei', published: daysAgo(6), featured: false, readingMinutes: 4 },
  { id: 7, title: 'Security reminder: turn on phishing-resistant sign-in', excerpt: 'Passkeys are now available for all staff accounts. Setup takes two minutes and removes the most common account takeover risk.', url: '#', imageUrl: img('news-security'), category: 'Security', author: 'IT Security Team', published: daysAgo(8), featured: false, readingMinutes: 2 },
  { id: 8, title: 'Sustainability report: office energy use down 18 percent', excerpt: 'Smart lighting, heat recovery and a travel policy refresh helped us beat this year\u2019s target ahead of schedule.', url: '#', imageUrl: img('news-green'), category: 'Company', author: 'Elena Rossi', published: daysAgo(11), featured: false, readingMinutes: 5 },
  { id: 9, title: 'Customer story: a hospital network goes paperless', excerpt: 'Clinicians now find policies and news in seconds, and printed noticeboards are history. Read how the rollout was planned and measured.', url: '#', imageUrl: img('news-health'), category: 'Customers', author: 'Laura Chen', published: daysAgo(14), featured: false, readingMinutes: 7 }
];
