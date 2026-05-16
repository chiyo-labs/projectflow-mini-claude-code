import type { ProjectState } from '@/types';

const STORAGE_KEY = 'projectflow-mini:state';

const initialState: ProjectState = {
  projectInfo: { name: '', targetUser: '', problem: '' },
  features: [],
};

export function loadFromLocalStorage(): ProjectState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    return JSON.parse(raw) as ProjectState;
  } catch {
    return initialState;
  }
}

export function saveToLocalStorage(state: ProjectState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // QuotaExceededError を無視
  }
}

export { initialState };
