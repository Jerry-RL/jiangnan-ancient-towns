"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { IMAGES } from "@/lib/images";

type SafeImageProps = {
  src: string;
  fallback?: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export const SafeImage = ({
  src,
  fallback = IMAGES.placeholder,
  alt,
  fill,
  width,
  height,
  className = "",
  sizes,
  priority = false,
}: SafeImageProps) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  const handleError = useCallback(() => {
    if (currentSrc !== fallback) {
      setCurrentSrc(fallback);
    } else if (currentSrc !== IMAGES.placeholder) {
      setCurrentSrc(IMAGES.placeholder);
      setFailed(true);
    }
  }, [currentSrc, fallback]);

  const isLocal =
    currentSrc.endsWith(".svg") ||
    currentSrc.startsWith("/media/") ||
    currentSrc.startsWith("/images/");

  if (failed && currentSrc.endsWith(".svg")) {
    return (
      <div
        className={`flex items-center justify-center bg-theme-accent-light ${fill ? "absolute inset-0" : ""} ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-sm tracking-widest text-theme-muted">
          {alt}
        </span>
      </div>
    );
  }

  const imageProps = {
    src: currentSrc,
    alt,
    className,
    onError: handleError,
    priority,
    sizes,
    unoptimized: isLocal,
  };

  if (fill) {
    return <Image {...imageProps} fill />;
  }

  return (
    <Image
      {...imageProps}
      width={width ?? 800}
      height={height ?? 600}
    />
  );
};
