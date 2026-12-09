export interface PrizeItem {
  place: string;
  rank: number;
  title: string;
  amount: string;
  amountNumber: number;
  badge: string;
  tagline: string;
  accent: 'gold' | 'silver' | 'bronze';
  perks: string[];
}

export interface TimelineStage {
  id: string;
  stageNumber: string;
  title: string;
  dateRange: string;
  subtitle: string;
  description: string;
  status: 'upcoming' | 'active' | 'completed' | 'proposed';
  badge: string;
  highlightNote?: string;
}

export interface ScheduleDay {
  dayNumber: string;
  title: string;
  date: string;
  focus: string;
  timingsConfirmed: boolean;
  confirmedTiming?: string;
  activities: string[];
}

export interface ChallengeStep {
  stepNumber: string;
  title: string;
  description: string;
}

export type AnnouncementCategory =
  | 'Registration Updates'
  | 'Actual Registration Invitations'
  | 'Starter Source Code Distribution'
  | 'Hackathon Commencement'
  | 'Submission Reminders'
  | 'Finalist Announcements'
  | 'Winner Announcements';

export interface AnnouncementItem {
  id: string;
  title: string;
  category: AnnouncementCategory;
  date: string;
  summary: string;
  isPinned?: boolean;
  status: 'published' | 'upcoming';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Registration' | 'Technical' | 'Evaluation & Prizes' | 'Grand Finale';
}

export interface ContactAndLinks {
  email: string;
  websiteUrl: string;
  whatsappChannelUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  unstopEventUrl: string;
  actualRegistrationUrl: string;
  googleFormUrl: string;
}

export interface HackathonConfigData {
  companyName: string;
  companyTagline: string;
  eventName: string;
  shortName: string;
  eventTagline: string;
  heroDescription: string;
  formatLabel: string;
  participationLabel: string;
  totalPrizePool: string;
  totalPrizeNumber: number;
  initialRegDeadline: string;
  proposedFinaleDate: string;
  handbookPdfUrl: string;
  handbookLastUpdated: string;
  timelineStages: TimelineStage[];
  scheduleDays: ScheduleDay[];
  challengeSteps: ChallengeStep[];
  prizes: PrizeItem[];
  announcements: AnnouncementItem[];
  faqs: FAQItem[];
  links: ContactAndLinks;
  termsAndConditions: string[];
}
