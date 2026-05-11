import AnnouncementBar from "./components/AnnouncementBar";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import LogoMarquee from "./components/LogoMarquee";
import HeroServiceSection from "./components/HeroServiceSection";
import FeaturedWorkSection from "./components/FeaturedWorkSection";
import ServicesList from "./components/ServicesList";
import Marquee from "./components/Marquee";
import BlogCards from "./components/BlogCards";
import Footer from "./components/Footer";
import LegacyCards from "./components/LegacyCards/LegacyCards";
import CTABanner from "./components/CTABanner/CTABanner";
// import Spotlight from "./components/Spotlight";

function App() {
  return (
    <div className="min-h-screen bg-[#f0efed]">
      <AnnouncementBar></AnnouncementBar>
      <Hero></Hero>
      <div className="mt-[40px] lg:mt-[60px]"><LogoMarquee /></div>
      <div className="mt-[40px] lg:mt-[60px]"><HeroServiceSection></HeroServiceSection></div>
      <div className="mt-[40px] lg:mt-[60px]"><FeaturedWorkSection></FeaturedWorkSection></div>
      <div className="mt-[40px] lg:mt-[60px]"><ServicesList></ServicesList></div>
      <div className="mt-[40px] lg:mt-[60px]"><Marquee></Marquee></div>
      <div className="mt-[40px] lg:mt-[60px]"><LegacyCards></LegacyCards></div>
      
      {/* Sections below keep their native layout spacing to prevent excessive scroll gaps */}
      <BlogCards></BlogCards>
      {/* <Spotlight></Spotlight> */}
      <CTABanner></CTABanner>
      <Footer></Footer>

    </div>
  );
}

export default App;