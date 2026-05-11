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
      <LogoMarquee />
      <HeroServiceSection></HeroServiceSection>
      <FeaturedWorkSection></FeaturedWorkSection>
      <ServicesList></ServicesList>
      <Marquee></Marquee>
      <LegacyCards></LegacyCards>
      <BlogCards></BlogCards>
      {/* <Spotlight></Spotlight> */}
      <CTABanner></CTABanner>
      <Footer></Footer>

    </div>
  );
}

export default App;