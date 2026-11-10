import BuiltForEveryone from "@/components/sections/BuiltForEveryone";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Partners from "@/components/sections/Partners";
import ReceiveAbroad from "@/components/sections/ReceiveAbroad";
import SpendAcrossBorders from "@/components/sections/SpendAcrossBorders";
import WhyUs from "@/components/sections/WhyUs";

import { WaitlistProvider } from "@/contexts/WaitlistContext";

export default function Home() {
  return (
    <WaitlistProvider>
      <main>
        <Hero />
        <div className="container mx-auto">
          <Partners />
        </div>
        <HowItWorks />
        <ReceiveAbroad />
        <SpendAcrossBorders />
        <div className="container mx-auto">
          <WhyUs />
          <BuiltForEveryone />
          <Faq />
        </div>
      </main>
    </WaitlistProvider>
  );
}
