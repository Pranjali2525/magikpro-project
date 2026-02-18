// components/providers/AuthProvider.tsx
"use client";

import { AuthProvider as AuthContextProvider } from "../../app/contexts/AuthContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthContextProvider>{children}</AuthContextProvider>;
}