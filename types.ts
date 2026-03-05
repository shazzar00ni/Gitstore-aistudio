
export enum View {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  REPOSITORY = 'REPOSITORY',
  PULL_REQUESTS = 'PULL_REQUESTS',
  AI_INSIGHTS = 'AI_INSIGHTS',
  SETTINGS = 'SETTINGS',
  NOTIFICATIONS = 'NOTIFICATIONS'
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  owner: string;
  stars: number;
  forks: number;
  healthScore: number;
  lastUpdated: string;
  isPrivate: boolean;
  language: string;
}

export interface Commit {
  id: string;
  message: string;
  author: string;
  date: string;
  sha: string;
}

export interface ReviewIssue {
  type: 'bug' | 'style' | 'improvement';
  severity: 'low' | 'medium' | 'high';
  line?: number;
  message: string;
  suggestion?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface PullRequest {
  id: string;
  title: string;
  description: string;
  author: User;
  status: 'open' | 'merged' | 'closed';
  createdAt: string;
  baseBranch: string;
  headBranch: string;
  filesChanged: number;
  additions: number;
  deletions: number;
  diff?: string;
}

export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
  language?: string;
}

export interface AIAnalysis {
  healthScore: number;
  securityVulnerabilities: number;
  potentialConflicts: number;
  optimizationSuggestions: string[];
}
