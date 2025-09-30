import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import Landing from "@/components/landing/Landing";
import About from "@/components/landing/About";
import Marquee from "@/components/landing/Marquee";
import Video from "@/components/landing/Video";
import Info from "@/components/landing/Info";
import Choice from "@/components/landing/Choice";
import Review from "@/components/landing/Review";
import SmoothScroll from "@/components/layout/SmoothScroll";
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
    <>
      <Head>
        <title>Premium Cello Tape - Strong, Reliable, Perfect for Every Task</title>
        <meta
          name="description"
          content="Discover our premium cello tape with superior adhesion, easy cutting, and long-lasting durability. Perfect for all your packaging and sealing needs."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SmoothScroll>
        <div>
          <Landing />
          <Video />
          <Marquee />
          <Info />
          <Choice />
          <Review />
          <About />
        </div>
      </SmoothScroll>
    </>
  );
}
