'use client';

import { Slide } from 'react-awesome-reveal';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import BackgroundImage from '@/assets/background_home.jpg';

export default function Home() {
  return (
    <div>
      <section className="flex justify-around items-center bg-graphite-dark h-screen">
        <div className="h-1/2 w-6/12 ml-5 flex flex-col justify-between items-start">
          <Slide className="w-11/12">
            <p className="text-6xl text-white text-start font-bold">
              A developer passionate about new challenges and focused on using <strong className="animate-pulse text-blue-light">technology</strong> to make a positive impact on people&apos;s lives. 
            </p>
          </Slide>

          <div className="w-32 flex flex-row items-center justify-between">
            <a href="https://github.com/ldunhao" target="_blank">
              <FaGithub size={24} color="#4B8BC7"/>
            </a>
            <a href="https://linkedin.com/in/ldunhao" target="_blank">
              <FaLinkedin size={24} color="#4B8BC7"/>
            </a>
            <a href="https://instagram.com/ldunhao" target="_blank">
              <FaInstagram size={24} color="#4B8BC7"/>
            </a>
          </div>
        </div>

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
