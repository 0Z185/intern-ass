
export type UserRole = 'SUPER_ADMIN' | 'SUPERVISOR' | 'INTERN' | 'HR';
export type AccountStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type AccessLevel = 'Intern' | 'Supervisor' | 'HR Officer';

export interface Track {
  id: string;
  name: string;
  description: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId: string;
  status: AccountStatus;
  accessLevel: AccessLevel; // Tier now matches identity type
  trackId?: string;
  supervisorName?: string;
  registrationDate: number;
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple_choice' | 'short_answer';
  options?: string[];
  correctAnswer: string;
  weight: number;
}

export interface Assessment {
  id: string;
  title: string;
  trackId: string;
  questions: Question[];
}

export interface Intern extends User {
  role: 'INTERN';
  trackId: string;
  supervisorName: string;
}

export interface AssessmentResult {
  internId: string;
  assessmentId: string;
  score: number;
  maxScore: number;
  answers: Record<string, string>;
  feedback: string;
  timestamp: number;
}
