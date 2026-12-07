"use client";

import { monserrat_regular } from "@/fonts/fonts"
import { cn } from "@/lib/utils"
import s from "./style.module.scss";
import { DynamicText } from "@/components/animations/Texts/DynamicText/DynamicText";

export const ProjectInfo = ({
    type,
    tags,
    name,
}: {
    type: string;
    tags: string[];
    name: string;
})=> {
    return (
        <div className={s.upper_part}>
            <div className="flex items-center">
                <DynamicText 
                    className={s.logo_title}
                    animationKey={type[0]}
                    as="h2"
                >
                    {type.split(" ").map(w => 
                        <span
                            key={`logo-${name}-${w}`}
                        >
                            {w}
                        </span>
                    )}
                </DynamicText>
            </div>
            <div 
                className={s.separator}
            />
            <div className={s.title_container}>
                <ul className="flex gap-x-8 gap-y-0.5 flex-wrap max-[760px]:gap-x-4">
                    {tags.map((t, i) =>         
                        <DynamicText
                            key={`tag-${i}`}
                            animationKey={t}
                            as="li"
                            className={cn(
                                monserrat_regular.className,
                                s.tag
                            )}
                        >
                            {t}
                        </DynamicText>
                    )}
                </ul>

                <DynamicText
                    animationKey={name}
                    className={s.title}
                    as="h3"
                >
                    {name}
                </DynamicText>
            </div>
        </div>
    )
}
