import AnnouncementBar from "./components/AnnouncementBar";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import LogoMarquee from "./components/LogoMarquee";
import HeroServiceSection from "./components/HeroServiceSection";
import FeaturedWorkSection from "./components/FeaturedWorkSection";

function App() {
  return (
    <div className="min-h-screen bg-[#f0efed]">
      <AnnouncementBar></AnnouncementBar>
      <Hero></Hero>
      <LogoMarquee />
      <HeroServiceSection></HeroServiceSection>
      <FeaturedWorkSection></FeaturedWorkSection>
    </div>
  );
}

export default App;