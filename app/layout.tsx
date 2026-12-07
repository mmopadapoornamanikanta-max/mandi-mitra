import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_Telugu } from "next/font/google";
import { BottomNav } from "@/components/BottomNav";
import { TopAppBar } from "@/components/TopAppBar";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansTelugu = Noto_Sans_Telugu({
  variable: "--font-noto-sans-telugu",
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mandi Mitra",
  description: "Know your crop's true price",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSans.variable} ${notoSansTelugu.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-flax text-bistre flex justify-center">
        <div className="flex min-h-screen w-full max-w-[430px] flex-col bg-flax shadow-sm">
          <TopAppBar />
          <main className="flex-1 px-4 py-5">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
