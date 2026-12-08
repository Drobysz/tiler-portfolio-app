"use client";

import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import s from "./style.module.scss";
import { motion } from "framer-motion";
import {
    VideoPlayer,
    SectionOverlays,
    InnerContent,
} from "./_components";
import { useWindowWidth } from "@/hooks";
import { cn } from "@/lib/utils";

export const Hero = ()=> {
    const refElevator = useRef<HTMLDivElement | null>(null);
    const [narrowed, setNarrowed] = useState(true);
    
    const isMobile = !(useWindowWidth(550) as boolean);
    const { scrollY: globalScrollY } = useScroll();
    const { scrollYProgress: localScrollYProgress } = useScroll({
        target: refElevator,
        offset: ["10% start", "90% end"]
    });

    useMotionValueEvent(globalScrollY, "change", (current)=> {
        if (current < 400) {
            setNarrowed(true);
        } else {
            setNarrowed(false);
        };
    });

    const initialClipPathValue = "inset(33.33% 33.33% 33.33% 33.33% round 24px)";
    const finalClipPathValue = "inset(0% 0% 0% 0% round 24px)";

    const insetValue = useTransform(
        localScrollYProgress, 
        [0, 1], 
        [
            initialClipPathValue,
            finalClipPathValue,
        ]
    );

    return (
        <section
            className={cn(
                "px-1.5",
                isMobile ? "h-full" : "h-[250vh]"
            )}
            ref={refElevator}
        >
            <div className="sticky top-0 pt-1.5">
                <motion.div
                    className={s.video_container}
                    style={{
                        clipPath: isMobile 
                            ? finalClipPathValue 
                            : insetValue
                    }}
                >
                    <VideoPlayer />
                    <SectionOverlays 
                        isNarrowed={(narrowed && !isMobile)}
                    />
                    <InnerContent 
                        isVisible={!narrowed || isMobile}
                    />
                </motion.div>
            </div>
        </section>
    )
}
