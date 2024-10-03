'use client';

import { Slide } from 'react-awesome-reveal';
import BackgroundImage from '@/assets/background_home.jpg';

export default function Home() {
  return (
    <div>
      <section className="flex justify-around items-center bg-graphite-dark h-screen">
        <Slide className="h-1/2 w-6/12 ml-5">
          {/* <Slide className="text-5xl text-white mb-2" duration={1000}>
            Lucas Dunhão
          </Slide>
          <Slide className="text-4xl text-white mb-4" duration={1500}>
            Software Developer
          </Slide> */}

          <p className="text-6xl text-white text-justify font-bold">
            A developer passionate about new challenges and focused on using <strong className="animate-pulse text-blue-light">technology</strong> to make a positive impact on people&apos;s lives. 
          </p>
        </Slide>

        <div 
          className="h-1/2 w-2/6 bg-cover bg-center"
          style={{
            backgroundImage: `url(${BackgroundImage.src})`,
            maskImage: "radial-gradient(farthest-side, black 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(farthest-side, black 0%, transparent 100%)",
          }}
        ></div>
      </section>

      <section className="flex justify-center items-center bg-blue h-screen">
        <h1>teste2</h1>
      </section>
    </div>
  );
}
