import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "后台管理 | 江南三大古镇",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-theme-paper text-theme-ink">
      {children}
    </div>
  );
}
