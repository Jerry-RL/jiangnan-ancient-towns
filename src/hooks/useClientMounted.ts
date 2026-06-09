"use client";

import { useEffect, useState } from "react";

/** 客户端挂载后为 true，用于避免 SSR 与首屏 hydration 不一致 */
export const useClientMounted = (): boolean => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
};
