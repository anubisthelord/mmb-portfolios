import Hero from "./components/Hero";
import Overview from "./components/Overview";
import StatRow from "./components/StatRow";
import BudgetCard from "./components/BudgetCard";
import Challenge from "./components/Challenge";
import Strategy from "./components/Strategy";
import CampaignStructure from "./components/CampaignStructure";
import Execution from "./components/Execution";
import Results from "./components/Results";
import ClientQuote from "./components/ClientQuote";
import Footer from "./components/Footer";
import ClosingImage from "./components/ClosingImage";

export default function App() {
  return (
    <>
      <main id="top" className="mx-auto container pt-6">
        <Hero />
        <div className="py-0">
          <Overview />
        </div>
        <StatRow />
        <BudgetCard />
        <Challenge />
        <Strategy />
        <CampaignStructure />
        {/* <Execution /> */}
        <Results />
        <ClientQuote />
       
        <ClosingImage />
      </main>
      <Footer />
    </>
  );
}
