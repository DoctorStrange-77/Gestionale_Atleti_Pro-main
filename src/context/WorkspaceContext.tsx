import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppWorkspace } from '../types';
import { STORAGE_KEYS } from '../config/storageKeys';

interface WorkspaceContextType {
  workspace: AppWorkspace;
  setWorkspace: (workspace: AppWorkspace) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = STORAGE_KEYS.WORKSPACE;
const DEFAULT_WORKSPACE: AppWorkspace = 'gestionale';

function getStoredWorkspace(): AppWorkspace {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored === 'gestionale' || stored === 'coaching') {
      return stored;
    }
  } catch {
    // ignore
  }
  return DEFAULT_WORKSPACE;
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspace, setWorkspaceState] = useState<AppWorkspace>(getStoredWorkspace);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, workspace);
    } catch {
      // ignore storage errors
    }
  }, [workspace]);

  return (
    <WorkspaceContext.Provider value={{ workspace, setWorkspace: setWorkspaceState }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace deve essere utilizzato all\'interno di un WorkspaceProvider');
  }
  return context;
};