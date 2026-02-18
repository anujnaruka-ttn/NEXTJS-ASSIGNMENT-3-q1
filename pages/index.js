import { Geist, Geist_Mono } from "next/font/google";
import HomePage from "./components/HomePage";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <main className={`${geistSans.className} ${geistMono.className} flex w-screen h-screen overflow-x-hidden overflow-y-auto items-center justify-center bg-[#1613173f] font-sans mx-auto
    border-[#3f353543] rounded-lg border-2`}>
      <HomePage/>
    </main>
  );
}