import { cn } from "@/lib/utils";
import { DetailedHTMLProps, HTMLAttributes } from "react"

type Props = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
    propClassName?: string
}

export const HomeSection: React.FC<Props> = ({ children, propClassName }) => {
    return (
        <section className={cn("flex justify-center items-center bg-graphite-dark h-screen", { propClassName })}>
            { children }
        </section>
    );
}