import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero/Hero";
import { Modules } from "@/components/sections/Modules/Modules";
import { Steps } from "@/components/sections/Steps/Steps";
import { Projects } from "@/components/sections/Projects/Projects";
import { Join } from "@/components/sections/Join/Join";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Modules />
        <Steps />
        <Projects />
        <Join />
      </main>
      <Footer />
    </>
  );
}
