import { cn } from '@/lib/utils';
import { DetailedHTMLProps, HTMLAttributes } from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
    iconSize?: number,
    iconColor?: string
};

export const Socials: React.FC<Props> = ({ className: propClassName, iconSize, iconColor }) => {
    const size = iconSize || 24;
    const color = iconColor || "#4B8BC7";

    return (
        <div className={cn("w-32 flex flex-row items-center justify-between", propClassName)}>
            <a href="https://github.com/ldunhao" target="_blank">
              <FaGithub size={size} color={color}/>
            </a>
            <a href="https://linkedin.com/in/ldunhao" target="_blank">
              <FaLinkedin size={size} color={color}/>
            </a>
            <a href="https://instagram.com/ldunhao" target="_blank">
              <FaInstagram size={size} color={color}/>
            </a>
          </div>
    );
}