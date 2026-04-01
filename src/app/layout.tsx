import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import TopNavigation from "@/components/layout/TopNavigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mirai | Hackathon Prototype",
  description: "AI-powered platform for student builders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-white overflow-hidden`}>
        <div className="flex h-screen w-full">
          <Sidebar />
          <div className="flex flex-col flex-1 min-w-0">
            <TopNavigation />
            <main className="flex-1 overflow-y-auto bg-slate-950 p-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
