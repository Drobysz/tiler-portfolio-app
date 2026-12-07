import { Transition, Variants } from "framer-motion";

export const transition: Transition = {
    'duration': 0.2,
    ease: [0.37, 0, 0.63, 1]
};

export const variants: Variants = {
    "initial": {
        filter: 'blur(15px)',
        opacity: 0,
        scale: 0.99
    },

    "animate": {
        filter: 'blur(0px)',
        opacity: 1,
        scale: 1
    },
};