export type SkillCategory =
  | 'All'
  | 'Computer Science & Tech'
  | 'Design & Creative'
  | 'Engineering & Robotics'
  | 'Sciences & Medicine'
  | 'Business & Finance'
  | 'Languages & Humanities'
  | 'Architecture & CAD';

export interface SkillOffered {
  id: string;
  name: string;
  category: SkillCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  endorsements: number;
  description?: string;
  tagColor?: string;
}

export interface SkillWanted {
  id: string;
  name: string;
  category: SkillCategory;
  urgency: 'Low' | 'Medium' | 'High';
  goal?: string;
}

export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar: string;
  reviewerField: string;
  rating: number;
  comment: string;
  skillExchanged: string;
  date: string;
}

export interface AcademicProgress {
  gpa: number;
  academicLevel: string;
  creditsExchanged: number;
  hoursTaught: number;
  hoursLearned: number;
  completedSwapsCount: number;
  studyStreakDays: number;
  synergyScore: number; // 0 - 100
  badges: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt: string;
    tier: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
  }>;
  milestones: Array<{
    id: string;
    title: string;
    target: number;
    current: number;
    unit: string;
    completed: boolean;
  }>;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  amount: number; // e.g. +1, -1, +15
  type: 'grant' | 'watch_video' | 'create_content' | 'peer_swap' | 'bonus';
  description: string;
  timestamp: string;
  relatedId?: string;
}

export interface UploadedContent {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorField: string;
  title: string;
  language: string;
  category: string;
  type: 'Cheatsheet' | 'Video Tutorial' | 'Code Guide' | 'Study Notes' | 'Exercise Pack';
  summary: string;
  content: string;
  codeSnippet?: string;
  fileUrl?: string;
  downloadsCount: number;
  createdAt: string;
  creditsEarned: number;
}

export interface CourseEpisode {
  id: string;
  episodeNumber: number;
  title: string;
  durationMinutes: number;
  creditCost: number; // default 1
  videoThumbnail?: string;
  videoTopic: string;
  videoUrl?: string;
  textSummary: {
    overview: string;
    keyConcepts: string[];
    codeSnippet?: string;
    syntaxSummary?: string;
    challenge?: string;
    practicalApplication: string;
  };
}

export interface LevelTrack {
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  badge: string;
  estimatedHours: number;
  episodes: CourseEpisode[];
}

export interface CourseTrack {
  id: string;
  title: string; // e.g. 'Java', 'Python', 'C', 'C++', 'PHP', 'SQL', 'HTML', 'CSS', 'JavaScript', 'C#', 'TypeScript', 'Spoken English'
  slug: string;
  category: SkillCategory;
  iconName: string;
  accentColor: string;
  bgGradient: string;
  tagline: string;
  description: string;
  popularFor: string;
  levels: {
    beginner: LevelTrack;
    intermediate: LevelTrack;
    advanced: LevelTrack;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  fieldOfStudy: string;
  age: number;
  avatarUrl: string;
  university: string;
  yearOfStudy: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  creditBalance: number; // Default 15
  creditHistory: CreditTransaction[];
  unlockedEpisodeIds: string[];
  watchedEpisodeIds: string[];
  createdContentIds: string[];
  skillsOffered: SkillOffered[];
  skillsWanted: SkillWanted[];
  academicProgress: AcademicProgress;
  availability: string;
  verifiedStudent: boolean;
  location?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  joinedDate: string;
  reviews: Review[];
}

export interface SwapRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterAvatar: string;
  requesterField: string;
  receiverId: string;
  receiverName: string;
  receiverAvatar: string;
  receiverField: string;
  skillOffered: string;
  skillRequested: string;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  sessionType: '1-on-1 Video Call' | 'In-Person Campus Meet' | 'Code/Project Review' | 'Async Study Notes';
  durationMinutes: number;
  proposedDate: string;
  message: string;
  createdAt: string;
  meetingLink?: string;
  notes?: string;
  ratingGivenByRequester?: number;
  reviewGivenByRequester?: string;
  ratingGivenByReceiver?: number;
  reviewGivenByReceiver?: string;
}

export interface ChatMessage {
  id: string;
  swapId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isSystem?: boolean;
}
