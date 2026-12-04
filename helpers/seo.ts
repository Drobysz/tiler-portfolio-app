import type { Metadata, MetadataRoute } from "next";
import {
    BUSINESS,
    GALLERY_ALTS,
    PAGES,
    PageKey,
    SITE,
} from "@/lib/seo";

export class SEO {
    static absoluteUrl(path: string = "/") {
        return path === "/" ? SITE.url : `${SITE.url}${path}`;
    }

    static rootMetadata(): Metadata {
        const { title, description } = PAGES.home;

        return {
            metadataBase: new URL(SITE.url),
            title: {
                default: title,
                template: `%s | ${SITE.name}`,
            },
            description,
            applicationName: SITE.name,
            verification: {
                google: SITE.googleVerification,
            },
        };
    }

    static pageMetadata(key: PageKey): Metadata {
        const { path, title, description } = PAGES[key];
        // The home title already contains the site name.
        const fullTitle = key === "home" ? title : `${title} | ${SITE.name}`;

        return {
            title: { absolute: fullTitle },
            description,
            alternates: { canonical: path },
            openGraph: {
                type: "website",
                locale: SITE.locale,
                siteName: SITE.name,
                url: path,
                title: fullTitle,
                description,
                images: [SITE.shareImage],
            },
        };
    }

    static localBusinessJsonLd() {
        const { address, geo, openingHours, areasServed } = BUSINESS;

        return {
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            "@id": `${SITE.url}/#business`,
            name: SITE.name,
            url: SITE.url,
            description: PAGES.home.description,
            image: SEO.absoluteUrl(SITE.shareImage),
            telephone: BUSINESS.phones.map(SEO.internationalPhone),
            email: BUSINESS.email,
            employee: {
                "@type": "Person",
                name: BUSINESS.tilerName,
                jobTitle: "Carreleur",
            },
            address: {
                "@type": "PostalAddress",
                streetAddress: address.street,
                postalCode: address.postalCode,
                addressLocality: address.city,
                addressRegion: address.region,
                addressCountry: address.country,
            },
            geo: {
                "@type": "GeoCoordinates",
                ...geo,
            },
            openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: openingHours.days,
                opens: openingHours.opens,
                closes: openingHours.closes,
            },
            areaServed: [
                ...areasServed.cities.map(name => ({ "@type": "City", name })),
                ...areasServed.departments.map(name => ({ "@type": "AdministrativeArea", name })),
            ],
            knowsAbout: BUSINESS.services,
            sameAs: BUSINESS.socialLinks,
        };
    }

    /** "06 78 32 20 60" -> "+33678322060" */
    static internationalPhone(phone: string) {
        return `+33${phone.replace(/\D/g, "").slice(1)}`;
    }

    /** Address and contact lines displayed in the footer and the menu. */
    static contactLines() {
        const { street, postalCode, city } = BUSINESS.address;

        return {
            phone: BUSINESS.phones.join(" / "),
            email: BUSINESS.email,
            street,
            city: `${postalCode} ${city.toUpperCase()}`,
        };
    }

    static galleryAlt(index: number) {
        return GALLERY_ALTS[index] ?? "";
    }

    static projectAlt(project: { name: string; cover_description: string }) {
        return `${project.name} : ${project.cover_description}`;
    }

    static sitemap(): MetadataRoute.Sitemap {
        return Object.values(PAGES).map(({ path, priority }) => ({
            url: SEO.absoluteUrl(path),
            lastModified: new Date(SITE.lastModified),
            changeFrequency: "monthly",
            priority,
        }));
    }

    static robots(): MetadataRoute.Robots {
        return {
            rules: {
                userAgent: "*",
                allow: "/",
            },
            sitemap: SEO.absoluteUrl("/sitemap.xml"),
        };
    }
}
