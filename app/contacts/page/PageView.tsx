"use client";

import AscendingImagesBackground from "@/components/Backgrounds/AscendingImagesBackground/AscendingImagesBackground"
import s from "./style.module.scss";
import {useContext, SubmitEvent, useState } from "react";
import { FormError } from "@/form_checker/FormScheme";
import { contactAction } from "@/form_checker/contactAction";
import forms from "@/json/contact_form.json";
import { Input, MainBtn } from "@/components";
import { GlobalContext } from "@/app/context/global.context";
import { useWindowWidth } from "@/hooks";

export const PageView = ()=> {
    const [errors, setErrors] = useState<FormError | null>();
    const { setNotification } = useContext(GlobalContext);
    const isFormExtended = useWindowWidth(590) as boolean;

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>)=> {
        e.preventDefault();
        setErrors(null);

        const res = contactAction(new FormData(e.currentTarget));

        if (res.message) {
            setNotification({
                status: res.success ? "success" : "error",
                text: res.message ?? "unknown"
            });

            if (!res.success) {
                setErrors(res.errors);
            }
        }

        if (res.success && res.redirectLink) {
            const opened = window.open(res.redirectLink, "_blank");
            if (!opened) {
                window.location.assign(res.redirectLink);
            }
        }
    }

    return (
         <div className={s.centralize}>
            <AscendingImagesBackground />
            <article
                className={s.contact_form_window}
            >
                <h1 className={s.title}>
                    Contact via Whatsapp
                </h1>
                <form 
                    onSubmit={handleSubmit}
                    className={s.form_container}
                >
                    {forms.map(form=>
                        <Input
                            key={form.name}
                            name={form.name}
                            label={form.label}
                            placeholder={form.placeholder}
                            options={form.options}
                            error={
                                errors 
                                && 
                                errors[form.name as keyof FormError]
                                &&
                                errors[form.name as keyof FormError]
                            }
                            colSpan={
                                form.name == "description"
                                ||
                                !isFormExtended
                                ? 2 : 1
                            }
                        />
                    )}
                    <div className="col-span-2 flex justify-center">
                        <MainBtn
                            withArrow
                            icon="link"
                            size="lg"
                            type="submit"
                        >
                            Contacter
                        </MainBtn>
                    </div>
                </form>
            </article>
        </div>
    )
}
