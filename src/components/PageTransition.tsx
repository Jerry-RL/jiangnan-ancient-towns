"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type PageTransitionProps = {
  children: React.ReactNode;
};

export const PageTransition = ({ children }: PageTransitionProps) => {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <div key={pathname} className={reduced ? undefined : "page-enter"}>
      {children}
    </div>
  );
};
