import Categories from "@/components/home/Categories";
import HeroSection from "@/components/home/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection/>
      <Categories/>
    </div>
  );
}
