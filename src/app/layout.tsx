import type { Metadata } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SiteShell } from "@/components/SiteShell";
import { DEFAULT_THEME } from "@/lib/themes";
import { SSR_DEFAULT_TIME_PERIOD } from "@/lib/time-of-day";

const notoSans = Noto_Sans_SC({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoSerif = Noto_Serif_SC({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "江南三大古镇 | 周庄 · 乌镇 · 河下",
  description:
    "周庄、乌镇、河下古镇国家5A级旅游景区官方门户。探索江南水乡的诗意栖居，感受千年运河文化。",
  keywords: ["周庄", "乌镇", "河下古镇", "5A景区", "江南水乡", "古镇旅游"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${notoSans.variable} ${notoSerif.variable} h-full`}
      data-time={SSR_DEFAULT_TIME_PERIOD}
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col paper-texture antialiased"
        suppressHydrationWarning
      >
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
