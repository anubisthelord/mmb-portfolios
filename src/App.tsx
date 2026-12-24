import Overview from "./components/final/Overview";

import Strategy from "./components/final/Strategy";
import Results from "./components/Results";
import ClientQuote from "./components/ClientQuote";
import Footer from "./components/Footer";
import Technology from "./components/Technology";
import Hero from "./components/final/Hero";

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
