export type Phase = 'MVP' | 'v1.0' | 'v2.0';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  phase: Phase;
  createdAt: number;
}

export interface ProjectInfo {
  name: string;
  targetUser: string;
  problem: string;
}

export interface ProjectState {
  projectInfo: ProjectInfo;
  features: FeatureItem[];
}

export type ProjectAction =
  | { type: 'HYDRATE'; payload: ProjectState }
  | { type: 'SET_PROJECT_INFO'; payload: Partial<ProjectInfo> }
  | { type: 'ADD_FEATURE'; payload: Omit<FeatureItem, 'id' | 'createdAt'> }
  | { type: 'RESET_ALL' };
