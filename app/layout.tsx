// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumina — Student Dashboard",
  description: "Track your learning journey with beautiful insights",
  themeColor: "#080810",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="grain antialiased bg-bg-base min-h-screen">
        {children}
      </body>
    </html>
  );
}
