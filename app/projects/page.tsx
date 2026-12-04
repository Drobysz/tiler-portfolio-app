import { SEO } from "@/helpers/seo";
import { Metadata } from "next";
import {
    Hero,
    ProjectsFeed,
} from "./_sections";

export const metadata: Metadata = SEO.pageMetadata("projects");

export default function ProjectsPage () {
    return (
        <div>
            <Hero />
            <ProjectsFeed />
        </div>
    )
}
