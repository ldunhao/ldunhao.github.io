import { Slide } from 'react-awesome-reveal';
import { Socials } from '@/components/Socials';
import BackgroundImage from '@/assets/background_home.jpg';

export const HomeAbout = () => (
    <>
        <div className="h-1/2 w-6/12 ml-5 flex flex-col justify-between items-start">
          <Slide className="w-11/12">
            <p className="text-6xl text-white text-start font-bold">
              A developer passionate about new challenges and focused on using <strong className="animate-pulse text-blue-light">technology</strong> to make a positive impact on people&apos;s lives. 
            </p>
          </Slide>

          <Socials />
        </div>

        <div 
          className="h-1/2 w-2/6 bg-cover bg-center"
          style={{
            backgroundImage: `url(${BackgroundImage.src})`,
            maskImage: "radial-gradient(farthest-side, black 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(farthest-side, black 0%, transparent 100%)",
          }}
        ></div>
    </>
)