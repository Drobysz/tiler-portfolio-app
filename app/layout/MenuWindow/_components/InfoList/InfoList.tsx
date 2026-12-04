import { SEO } from "@/helpers/seo";
import { monserrat_regular } from "@/fonts/fonts"
import { cn } from "@/lib/utils"
import s from "./style.module.scss";
import { Fragment } from "react";

export const InfoList = ()=> {
    const contacts = SEO.contactLines();
    const listInfo = [
        contacts.phone,
        contacts.email,
        contacts.city,
        contacts.street,
        `DP Carrelage copyright © ${(new Date).getFullYear().toString()}`,
    ];

    return (
        <div className={cn(
            s.infoList,
            monserrat_regular.className
        )}>
            {listInfo.map((el, id)=>
                <Fragment
                    key={`${el}-${id}`}
                >
                    <span>
                        {el}
                    </span>
                </Fragment>
            )}
        </div>
    )
}