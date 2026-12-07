"use client";

import { 
    motion, 
    AnimatePresence
} from "framer-motion";
// import { cn } from "@/lib/utils"
// import s from "./style.module.scss";
import {
    variants,
    transition,
} from "./framer-values";

export const ExtandableDescription = ({
    isExtended,
    description,
}: {
    isExtended: boolean;
    description: string;
})=> {
    return (
        <AnimatePresence
            initial={false}
        >
            {isExtended &&
                <motion.p
                    initial="initial"
                    animate="animate"
                    exit="initial"
                    variants={variants}
                    transition={transition}
                >
                    {description}
                </motion.p>
            }
        </AnimatePresence>
    )
}