import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import posthog from '../lib/posthog';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: 'ADMINISTRATOR' | 'STORE_MANAGER' | 'STOREKEEPER' | 'AUDITOR' | 'REQUESTER';
  departmentId?: string | null;
  departmentName?: string | null;
  storeId?: string | null;
  status: 'PENDING_APPROVAL' | 'ACTIVE' | 'INACTIVE';
  employeeCode?: string | null;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  setSession: (sessionPayload: any) => void;
  setUser: (user: AuthUser) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setSession: (sessionPayload) => {
        const data = sessionPayload?.data || sessionPayload;
        set({
          accessToken: data?.accessToken || null,
          refreshToken: data?.refreshToken || null,
          user: data?.user || null,
        });
      },
      setUser: (user) => set({ user }),
      clearSession: () => {
        posthog.reset();
        set({ accessToken: null, refreshToken: null, user: null });
      },
    }),
    { name: 'store-mgmt-auth' },
  ),
);
