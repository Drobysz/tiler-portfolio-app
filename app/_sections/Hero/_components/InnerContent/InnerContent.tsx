import s from "./style.module.scss";
import {
    Title,
    LastProjCard,
} from "./_components";

export const InnerContent = ({
    isVisible,
}: {
    isVisible: boolean;
})=> {
    return (
        <div className={isVisible ? s.inner_content : "sr-only"}>
            <Title isVisible={isVisible} />
            {isVisible && <LastProjCard />}
        </div>
    )
}
