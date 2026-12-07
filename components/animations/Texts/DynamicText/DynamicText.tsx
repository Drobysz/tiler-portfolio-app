"use client";

import { 
    motion, 
    AnimatePresence 
} from "framer-motion";
import {
    variants,
    transition,
} from "./framer-values";
import { ReactNode } from "react";

export const DynamicText = ({
    children,
    animationKey,
    as = "p",
    className
}: {
    children: ReactNode;
    animationKey: string | number;
    as?: "p" | "div" | "span" | "li" | "h1" | "h2" | "h3";
    className?: string;
})=> {
    const Component = motion[as];

    return (
        <AnimatePresence
            initial={false}
            mode="wait"
        >
            <Component
                key={animationKey}
                initial="initial"
                animate="animate"
                exit="initial"
                variants={variants}
                transition={transition}
                className={className}
            >
                {children}
            </Component>
        </AnimatePresence>
    )
}
