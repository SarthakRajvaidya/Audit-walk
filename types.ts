export enum ProjectStatus {
  ON_TRACK = 'On Track',
  DELAYED = 'Delayed',
  FLAGGED = 'Flagged'
}

export enum AuditStatus {
  PENDING = 'Pending',
  UNDER_REVIEW = 'Under Review',
  VERIFIED = 'Verified',
  CORRECTED = 'Corrected'
}

export interface Project {
  id: string;
  name: string;
  department: string;
  contractor: string;
  startDate: string;
  endDate: string;
  budget: number; // In INR
  progress: number; // 0-100
  status: ProjectStatus;
  location: string;
  ward: number;
  description: string;
  flags: number;
  coordinates: [number, number]; // [lat, lng]
}

export interface AuditSubmission {
  id: string;
  projectId: string;
  timestamp: string;
  photoUrl: string;
  comment: string;
  ward: number;
}

export interface Project {
  id: string;
  name: string;
  department: string;
  contractor: string;
  startDate: string;
  endDate: string;
  budget: number;
  progress: number;
  released: number; // Add this line
  utilized: number; // Add this line
  status: ProjectStatus;
  location: string;
  ward: number;
  description: string;
  flags: number;
  coordinates: [number, number];
}


export interface LeaderboardEntry {
  id: string;
  name: string;
  onTimePercentage: number;
  avgDelay: number;
  satisfactionScore: number;
  totalFlags: number;
  rank: number;
}