import type { MetadataRoute } from "next";
import { SEO } from "@/helpers/seo";

export default function robots(): MetadataRoute.Robots {
    return SEO.robots();
}
