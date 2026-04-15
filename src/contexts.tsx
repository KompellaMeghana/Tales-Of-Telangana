import React, { createContext, useContext } from 'react';

// ─── Toast System Types ────────────────────────────────────────────────────────────
export type ToastType = 'success' | 'error' | 'info';
export interface Toast { id: number; message: string; type: ToastType; }
export interface ToastContextType { showToast: (msg: string, type?: ToastType) => void; }
export const ToastContext = createContext<ToastContextType>({ showToast: () => {} });
export const useToast = () => useContext(ToastContext);

// ─── User State Types ────────────────────────────────────────────────────
export interface UserState {
  visitedPlaces: string[];
  bookmarkedPlaces: string[];
  points: number;
}

export interface UserContextType {
  userState: UserState;
  visitPlace: (id: string) => void;
  toggleBookmark: (id: string) => void;
  addPoints: (pts: number) => void;
}

export const UserContext = createContext<UserContextType>({
  userState: { visitedPlaces: [], bookmarkedPlaces: [], points: 0 },
  visitPlace: () => {},
  toggleBookmark: () => {},
  addPoints: () => {},
});

export const useUser = () => useContext(UserContext);

// ─── Language Types ────────────────────────────────────────────────────────────
export interface LangContextType { lang: string; setLang: (l: string) => void; }
export const LangContext = createContext<LangContextType>({ lang: 'en', setLang: () => {} });
export const useLang = () => useContext(LangContext);

// ─── Auth Types ─────────────────────────────────────────────────────────────
export interface AuthSession { name: string; email: string; }
export interface AuthContextType { session: AuthSession | null; logout: () => void; }
export const AuthContext = createContext<AuthContextType>({ session: null, logout: () => {} });
export const useAuth = () => useContext(AuthContext);
