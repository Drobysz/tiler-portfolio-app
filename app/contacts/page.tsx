import { SEO } from "@/helpers/seo";
import { Metadata } from "next";
import { PageView } from "./page/PageView";

export const metadata: Metadata = SEO.pageMetadata("contacts");

export default function ContactPage() {
    return (
        <PageView />
    )
}
