import { SEO } from "@/helpers/seo";
import { Metadata } from "next";
import PageView from "./page/PageVIew";
import { Suspense } from "react";

export const metadata: Metadata = SEO.pageMetadata("furnishers");

export default function FurnisherPage () {
    return (
        <Suspense>
            <PageView />
        </Suspense>
    )
}
