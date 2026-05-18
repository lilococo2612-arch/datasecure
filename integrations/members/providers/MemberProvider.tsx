import React, { useState, useEffect, useCallback, ReactNode } from 'react';
import { MemberActions, MemberContext, MemberState } from '.';
import { getCurrentMember, Member } from '..';

interface MemberProviderProps {
  children: ReactNode;
}

export const MemberProvider: React.FC<MemberProviderProps> = ({ children }) => {
  const [state, setState] = useState<MemberState>({
    member: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  });

  const updateState = useCallback((updates: Partial<MemberState>) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const actions: MemberActions = {
    loadCurrentMember: useCallback(async () => {
      updateState({ isLoading: true, error: null });
      const member = await getCurrentMember();
      updateState({ member, isAuthenticated: !!member, isLoading: false });
    }, [updateState]),
    login: useCallback(() => { window.location.href = '/api/auth/login'; }, []),
    logout: useCallback(() => { window.location.href = '/api/auth/logout'; }, []),
    clearMember: useCallback(() => {
      updateState({ member: null, isAuthenticated: false, isLoading: false, error: null });
    }, [updateState]),
  };

  useEffect(() => { actions.loadCurrentMember(); }, []);

  return (
    <MemberContext.Provider value={{ ...state, actions }}>
      {children}
    </MemberContext.Provider>
  );
};
