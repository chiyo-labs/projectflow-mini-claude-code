'use client';

import { useReducer, useEffect, useState } from 'react';
import type { ProjectState, ProjectAction, ProjectInfo, FeatureItem } from '@/types';
import { loadFromLocalStorage, saveToLocalStorage, initialState } from '@/lib/localStorage';

function projectReducer(state: ProjectState, action: ProjectAction): ProjectState {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;
    case 'SET_PROJECT_INFO':
      return {
        ...state,
        projectInfo: { ...state.projectInfo, ...action.payload },
      };
    case 'ADD_FEATURE':
      return {
        ...state,
        features: [
          ...state.features,
          { ...action.payload, id: crypto.randomUUID(), createdAt: Date.now() },
        ],
      };
    case 'RESET_ALL':
      return initialState;
    default:
      return state;
  }
}

export function useProjectStore() {
  // 初回レンダリングは常に initialState（server と client で一致させる）
  const [state, dispatch] = useReducer(projectReducer, initialState);
  const [hydrated, setHydrated] = useState(false);

  // マウント後に localStorage から復元（クライアントのみ実行）
  useEffect(() => {
    dispatch({ type: 'HYDRATE', payload: loadFromLocalStorage() });
    setHydrated(true);
  }, []);

  // hydrate 完了後の state 変化のみ保存（初回の initialState は保存しない）
  useEffect(() => {
    if (hydrated) {
      saveToLocalStorage(state);
    }
  }, [state, hydrated]);

  const setProjectInfo = (field: keyof ProjectInfo, value: string) =>
    dispatch({ type: 'SET_PROJECT_INFO', payload: { [field]: value } });

  const addFeature = (item: Omit<FeatureItem, 'id' | 'createdAt'>) =>
    dispatch({ type: 'ADD_FEATURE', payload: item });

  const resetAll = () => dispatch({ type: 'RESET_ALL' });

  return { state, setProjectInfo, addFeature, resetAll };
}
