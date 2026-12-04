import { SEO } from "@/helpers/seo";
import { monserrat_regular } from "@/fonts/fonts"
import { cn } from "@/lib/utils"
import s from "./style.module.scss";
import { Fragment } from "react";
import { useWindowWidth } from "@/hooks";

export const InfoLine = ()=> {
    const isMoreThen950px = useWindowWidth(950) as boolean;
    const contacts = SEO.contactLines();
    const listInfo = [
        `DP Carrelage copyright © ${(new Date).getFullYear().toString()}`,
        contacts.phone,
        contacts.email,
        contacts.street,
        contacts.city
    ];
    const listInfoLen = listInfo.length;

    return (
        <div className={cn(
            s.line_info,
            monserrat_regular.className
        )}>
            {listInfo.map((el, id)=>
                <Fragment
                    key={`${el}-${id}`}
                >
                    <span>
                        {el}
                    </span>
                    {(id < listInfoLen - 1 
                        && 
                        isMoreThen950px
                    ) &&
                        <span className={s.puce}>
                            •
                        </span>
                    }
                </Fragment>
            )}
        </div>
    )
}