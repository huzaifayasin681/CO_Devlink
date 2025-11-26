import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedWrapper from "@/components/AnimatedWrapper";
import CustomCursor from "@/components/CustomCursor";
import SessionProvider from "@/components/SessionProvider";
import AIChatbot from "@/components/AIChatbot";
import { LoadingProvider } from "@/contexts/LoadingContext";
import LoadingOverlay from "@/components/LoadingOverlay";
import GlobalLoadingHandler from "@/components/GlobalLoadingHandler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Devlink - Engineering Your Digital Reality",
  description: "Expert MERN Stack, Flutter & React Native Development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased cursor-none`}
      >
        <SessionProvider>
          <LoadingProvider>
            <GlobalLoadingHandler />
            <CustomCursor />
            <Navbar />
            <AnimatedWrapper>{children}</AnimatedWrapper>
            <Footer />
            <AIChatbot />
          </LoadingProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
