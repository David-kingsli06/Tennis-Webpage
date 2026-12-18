import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { PhilosophySection } from "./components/PhilosophySection";
import { StatsSection } from "./components/StatsSection";
import { ProgramsSection } from "./components/ProgramsSection";
import { MembershipSection } from "./components/MembershipSection";
import { Footer } from "./components/Footer";
import { ScrollRevealObserver } from "./components/ScrollRevealObserver";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f7f7f7]">
      <ScrollRevealObserver />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <StatsSection />
        <ProgramsSection />
        <MembershipSection />
      </main>
      <Footer />
    </div>
  );
}
