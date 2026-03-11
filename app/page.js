import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Countdown from "../components/Countdown";
import Gallery from "../components/Gallery";
import Guestbook from "../components/Guestbook";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Countdown />
      <Gallery />
      <Guestbook />
    </>
  );
}