import HeroSection from "./components/sections/HeroSection";
export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* <Navbar /> */}
      <div className="relative">
        <HeroSection />
        {/* <LogoMarquee /> */}
      </div>
    </main>
  );
}
