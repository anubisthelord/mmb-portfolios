import ClientQuote from "../components/final/ClientQuote";
import Footer from "../components/final/Footer";
import Hero from "../components/final/Hero";
import Overview from "../components/final/Overview";
import Results from "../components/final/Results";
import Strategy from "../components/final/Strategy";
import Technology from "../components/final/Technology";

export default function App() {
  return (
    <>
      <main id="top" className="mx-auto bg-[#Fff] pt-6">
        <div className="container mx-auto">
          <Hero />
          <Overview />
          <section className="relative isolate">
            {/* Background overlay */}
            <div className="absolute inset-x-0 top-1/2 -z-10 my-auto h-[80%] mx-12 -translate-y-1/2 bg-[#F2F5FC]" />
            <Strategy />
            <Technology />
            <Results />
          </section>
          <ClientQuote />
        </div>
        <Footer />
      </main>

    </>
  );
}
