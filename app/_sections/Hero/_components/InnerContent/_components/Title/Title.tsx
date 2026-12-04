import { SplitByRowsText } from "@/components/animations/Texts/SplitByRowsText/SplitByRowsText"
import s from "./style.module.scss";
import { Fragment } from "react";

const ROWS = [
    "Je maîtrise",
    "l‘art du",
    "carrelage.",
];

// The h1 stays in the DOM for search engines. The animated rows are mounted
// only once the title is visible, so the animation is not played unseen.
export const Title = ({
    isVisible,
}: {
    isVisible: boolean;
})=> {
    return (
        <h1 className={s.title}>
            {isVisible
                ? ROWS.map(row=>
                    <Fragment key={row}>
                        <SplitByRowsText tag="span">
                            {row}
                        </SplitByRowsText>
                        {" "}
                    </Fragment>
                )
                : ROWS.join(" ")
            }
        </h1>
    )
}
