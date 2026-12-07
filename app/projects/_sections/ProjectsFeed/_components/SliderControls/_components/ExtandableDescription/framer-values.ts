import { Transition, Variants } from "framer-motion";

export const transition: Transition = {
    'duration': 0.2,
    ease: [0.37, 0, 0.63, 1]
};

export const variants: Variants = {
    "initial": {
        filter: 'blur(5px)',
        opacity: 0,
        height: 0,
        scale: 0.98
    },

    "animate": {
        filter: 'blur(0px)',
        opacity: 1,
        height: 'auto',
        scale: 1
    },
};