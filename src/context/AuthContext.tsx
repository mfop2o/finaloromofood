import React, { createContext, useReducer, useContext, ReactNode } from 'react';

// Define the structure of the auth state
interface AuthState {
  isAuthenticated: boolean;
}

// Define action types
type AuthAction = { type: 'LOGIN' } | { type: 'LOGOUT' };

// Initial state
const initialState: AuthState = {
  isAuthenticated: localStorage.getItem('isAuthenticated') === 'true' || false,
};

// Create the context
const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
} | undefined>(undefined);

// Reducer function to update auth state
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      localStorage.setItem('isAuthenticated', 'true');
      return { ...state, isAuthenticated: true };
    case 'LOGOUT':
      localStorage.setItem('isAuthenticated', 'false');
      return { ...state, isAuthenticated: false };
    default:
      return state;
  }
}

// AuthProvider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}