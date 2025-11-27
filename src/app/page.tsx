import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Partners } from "@/components/Partners";
import { Timeline } from "@/components/Timeline";
import { Footer } from "@/components/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-orange-600">
      <Header />
      <Hero />
      <About />
      <Work />
      <Partners />
      <Timeline />
      <Footer />
    </main>
  );
}
