'use client';

import { HomeAbout } from '@/components/Home/About';
import { HomeSection } from '@/components/Home/HomeSection';
import { HomeTimeline } from '@/components/Home/Timeline';

export default function Home() {
  return (
    <div>
      <HomeSection className="justify-around">
        <HomeAbout />
      </HomeSection>


      <HomeSection>
        <HomeTimeline />
      </HomeSection>
    </div>
  );
}
