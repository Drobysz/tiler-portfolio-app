/**
 * SEO data of the site.
 * Business information comes from https://www.puget-carrelage.fr/
 * (home, "mentions légales" and contact pages).
 */
import socialMedias from "@/json/sm_list.json";

export const SITE = {
    url: "https://dp-carrelage.vercel.app",
    name: "DP Carrelage",
    locale: "fr_FR",
    googleVerification: "G4CpAGwy7OEVng4W7uwpp8fvVFN-6thnK6mCszEAa3o",
    shareImage: "/poster.jpg",
    lastModified: "2026-12-04",
};

export const BUSINESS = {
    tilerName: "Didier Puget",
    // Kept at the owner's request: not the numbers of puget-carrelage.fr
    phones: ["06 78 32 20 60"],
    mobilePhone: "06 78 32 20 60",
    email: "contact@puget-carrelage.fr",
    address: {
        street: "750, rue de la Grande Charrière",
        postalCode: "01290",
        city: "Grièges",
        region: "Auvergne-Rhône-Alpes",
        country: "FR",
    },
    geo: {
        latitude: 46.255540438790185,
        longitude: 4.840722497011593,
    },
    openingHours: {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
    },
    areasServed: {
        cities: ["Grièges", "Mâcon", "Bourg-en-Bresse"],
        departments: ["Ain", "Saône-et-Loire", "Rhône"],
    },
    services: ["Carrelage", "Faïence", "Parquet", "Panneaux décoratifs"],
    socialLinks: socialMedias.map(({ link }) => link),
};

export type PageKey = "home" | "projects" | "contacts" | "furnishers";

export type PageSEO = {
    path: string;
    title: string;
    description: string;
    priority: number;
};

export const PAGES: Record<PageKey, PageSEO> = {
    home: {
        path: "/",
        title: "Carreleur à Grièges, près de Mâcon (Ain) | DP Carrelage",
        description:
            "Carreleur à Grièges, près de Mâcon : pose de carrelage, faïence, parquet et panneaux décoratifs dans l’Ain, la Saône-et-Loire et le Rhône.",
        priority: 1,
    },
    projects: {
        path: "/projects",
        title: "Réalisations de carrelage et faïence autour de Mâcon",
        description:
            "Découvrez des réalisations de carrelage, faïence et parquet : salles de bains, cuisines, séjours et terrasses autour de Mâcon et dans l’Ain.",
        priority: 0.8,
    },
    contacts: {
        path: "/contacts",
        title: "Contact carreleur à Grièges, près de Mâcon",
        description:
            "Présentez votre projet de carrelage, faïence, parquet ou panneaux décoratifs à Grièges, Mâcon ou Bourg-en-Bresse et contactez-nous via WhatsApp.",
        priority: 0.8,
    },
    furnishers: {
        path: "/furnishers",
        title: "Fournisseurs de carrelage et revêtements",
        description:
            "Découvrez Vieille Materiaux et Climent-Saone, fournisseurs de carrelage, revêtements et matériaux pour vos projets de rénovation et d’aménagement.",
        priority: 0.8,
    },
};

/** Alternative texts of the gallery photos, in the order of /illustration/tileN.jpg */
export const GALLERY_ALTS: string[] = [
    "Carrelage en marbre à motif de cubes en trompe-l’œil, tons vert, rose et noir",
    "Sol carrelé gris à pose géométrique en diagonale, joints foncés",
    "Faïence murale blanche rectangulaire posée à joints décalés",
    "Mur en carreaux roses brillants à relief ondulé",
    "Carrelage carré effet marbre blanc veiné de gris",
    "Carreaux de ciment bleus et blancs à motifs de feuilles dans des cercles",
    "Mosaïque bleu et vert à effet de cubes en trois dimensions",
    "Carreaux à motifs de rosaces bleues et noires sur fond blanc",
    "Sol en mosaïque de pierres irrégulières bleues, vertes et grises",
    "Mur en grands carreaux de marbre blanc posés à joints décalés",
    "Mosaïque d’octogones en terre cuite avec cabochons colorés",
    "Carrelage rectangulaire gris anthracite effet béton",
    "Carreaux gris à bandes diagonales blanches formant un motif graphique",
    "Mosaïque grise à pastilles rondes encadrées de petits carreaux",
    "Carrelage rectangulaire gris clair effet béton",
    "Azulejos bleus et blancs à motifs floraux",
    "Carrelage hexagonal en nuances de gris et de noir",
    "Parquet en bois posé à bâtons rompus",
];
