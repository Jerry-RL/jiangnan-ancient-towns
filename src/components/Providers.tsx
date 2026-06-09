"use client";

import { ThemeProvider } from "@/contexts/ThemeProvider";
import { ScrollProgress } from "@/components/ScrollProgress";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider>
      <ScrollProgress />
      {children}
    </ThemeProvider>
  );
};
