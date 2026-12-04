import type { MetadataRoute } from "next";
import { SEO } from "@/helpers/seo";

export default function sitemap(): MetadataRoute.Sitemap {
    return SEO.sitemap();
}
