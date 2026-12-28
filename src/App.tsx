import BrandIdentitySection from "./components/case-study/BrandIdentitySection";
import CaseStudyCard from "./components/case-study/CaseStudyCard";
import CtaBanner from "./components/case-study/CtaBanner";
import FramerSitesSection from "./components/case-study/FramerSitesSection";
import OurStrategicApproachSection from "./components/case-study/OurStrategicApproachSection";
import ReusableTable from "./components/case-study/ReusableTable";
import SteelBackgroundSection from "./components/case-study/SteelBackgroundSection";
import VisualStorySection from "./components/case-study/VisualStorySection";



function CellarMissionCaseStudy() {
    return (
        <div className="bg-white min-h-screen">
<SteelBackgroundSection />


<section className="w-full container mx-auto py-32 grid grid-cols-2 gap-5">
<ReusableTable
  heading={"Ad Group Performance"}
  headingPosition="left"
//   description="The Search campaign was further organized into two active ad groups: W Cellar Design and Cellar."
    headers={{
        metric: "Metric",
        wCellarDesign: "W Cellar Design",
        cellar: "Cellar",
    }}
    data={[
        {
            metric: "Impressions",
            wCellarDesign: "3,859",
            cellar: "1,059",
        },
        {
            metric: "Clicks",
            wCellarDesign: "307",
            cellar: "80",
        },
        {
            metric: "CTR",
            wCellarDesign: "7.96%",
            cellar: "7.55%",
        },
        {
            metric: "Conversions",
            wCellarDesign: "51",
            cellar: "14",
        },
        {
            metric: "Average CPC",
            wCellarDesign: "£0.61",
            cellar: "£0.58",
        },
    ]}
    minWidth="600px"
/>

<ReusableTable
  heading={"Ad Group Performance"}
  headingPosition="right"
//   description="The Search campaign was further organized into two active ad groups: W Cellar Design and Cellar."
    headers={{
        metric: "Metric",
        wCellarDesign: "W Cellar Design",
        cellar: "Cellar",
    }}
    data={[
        {
            metric: "Impressions",
            wCellarDesign: "3,859",
            cellar: "1,059",
        },
        {
            metric: "Clicks",
            wCellarDesign: "307",
            cellar: "80",
        },
        {
            metric: "CTR",
            wCellarDesign: "7.96%",
            cellar: "7.55%",
        },
        {
            metric: "Conversions",
            wCellarDesign: "51",
            cellar: "14",
        },
        {
            metric: "Average CPC",
            wCellarDesign: "£0.61",
            cellar: "£0.58",
        },
    ]}
    minWidth="600px"
/>
</section>


<FramerSitesSection />

            <OurStrategicApproachSection />

            <BrandIdentitySection />

            <VisualStorySection
                eyebrow="Behind The Experience"
                heading="Designing Digital Experiences That Move Businesses Forward"
                description="A closer look at our creative process, technical execution, and the thinking behind every digital experience we build."
                videoSrc="/demovideo.mp4"
                poster="/MainStreetThumbnail.png"
            />

            <CtaBanner />

            <section className="w-full py-20 px-5 md:px-8">
                <div className="container mx-auto">

                    {/* Section Heading */}
                    <div className="max-w-2xl mx-auto text-center mb-12">


                        <h2 className="text-3xl md:text-5xl font-semibold text-[#272D57] tracking-tight mb-4">
                            Featured Case Studies
                        </h2>

                        <p className="text-base md:text-lg text-[#626b7a] ">
                            Explore how we help businesses build better digital experiences
                            and achieve measurable results through thoughtful design and development.
                        </p>
                    </div>

                    {/* Case Study Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        <CaseStudyCard
                            image="/seasiacasestudy.png"
                            imageAlt="Cerebra cybersecurity platform"
                            category="Enterprise Cybersecurity"
                            title="Seasia Infotech"
                            description="Created a unified growth framework that helped drive consistent, high-quality leads across markets."
                            metric="424%"
                            metricLabel="Website Traffic Growth"
                        />

                        <CaseStudyCard
                            image="/UnitedBuildingSolutionsThumbnail.png"
                            imageAlt="Cellar Maison luxury wine storage"
                            category="Luxury Wine Storage"
                            title="United Building Solutions"
                            description="Built a scalable paid acquisition framework for United Building Solution using Google Ads and performance marketing, streamlining campaign structure and targeting to support consistent demand across service-led markets."
                            metric="115"
                            metricLabel="Conversions Generated"
                        />

                        <CaseStudyCard
                            image="/MainStreetThumbnail.png"
                            imageAlt="MovieMate movie booking application"
                            category="Entertainment & Technology"
                            title="Mainstreet Equity Corp"
                            description="Built a Growth-as-a-Service model integrating full-stack design, development, and marketing. Leveraging iterative sprints and analytics for smarter, faster growth."
                            metric="3x"
                            metricLabel="Faster Booking Experience"
                        />



                    </div>
                </div>
            </section>
        </div>
    );
}

export default CellarMissionCaseStudy;
