import { animated, useSpring } from "@react-spring/web";
import { useState } from 'react';

export const AnimatedText: React.FC<{ textToAnimate: string }> = (props) => {
    const [reverse, setReverse] = useState<boolean>(false);
    const { textToAnimate } = props;

    const onRest = () => {
        if (!reverse) {
            setTimeout(() => setReverse(true), 5000);
        } else {
            setReverse(false)
        }
    }

    const animationProps = useSpring({
        from: { opacity: 0, transform: 'translateY(20px)' },
        to: { opacity: 1, transform: 'translateY(0px)' },
        loop: { reverse: true },
        config: { duration: 2000 },
        onRest
    });

    return (
        <div className="flex ml-2">
            <animated.h1 style={animationProps} className="ml-2 text-white">
                { textToAnimate }
            </animated.h1>
        </div>
    )
}