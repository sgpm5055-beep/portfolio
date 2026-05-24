import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { StrategicBets } from "@/components/StrategicBets";
import { CaseStudy } from "@/components/CaseStudy";
import { Timeline } from "@/components/Timeline";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { VoiceAgentDemo } from "@/components/demos/VoiceAgentDemo";
import { SuperConnectDemo } from "@/components/demos/SuperConnectDemo";
import { FindMyCollegeGraph } from "@/components/demos/FindMyCollegeGraph";
import { InsightARCScorer } from "@/components/demos/InsightARCScorer";
import { caseStudies } from "@/lib/content";

const demos: Record<string, React.ReactNode> = {
  "hv-bot": <VoiceAgentDemo />,
  superconnect: <SuperConnectDemo />,
  findmycollege: <FindMyCollegeGraph />,
  insightarc: <InsightARCScorer />,
};

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StrategicBets />
        {caseStudies.map((cs) => (
          <CaseStudy key={cs.id} cs={cs} demo={demos[cs.id]} />
        ))}
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
