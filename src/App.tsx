import Hero from "./components/Hero";
import Overview from "./components/Overview";

import Strategy from "./components/Strategy";
import Results from "./components/Results";
import ClientQuote from "./components/ClientQuote";
import Footer from "./components/Footer";
import ClosingImage from "./components/ClosingImage";
import Technology from "./components/Technology";

export default function App() {
  return (
    <>
      <main id="top" className="mx-auto bg-[#Fff] pt-6">
        <div className="container mx-auto">
          <Hero />
          <div className="py-0">
            <Overview />
          </div>
          {/* <StatRow />
        <BudgetCard /> */}

          <Strategy />
          {/* <CampaignStructure /> */}
          {/* <Execution /> */}

          <Technology />
          <Results />
          <ClientQuote />

          <ClosingImage />

        </div>
        <Footer />
      </main>

    </>
  );
}
