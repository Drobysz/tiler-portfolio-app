import { ContactForm } from "@/types/contact";
import { BUSINESS } from "@/lib/seo";
import { SEO } from "./seo";

export class MessageService {
    static sendMessageWhatsapp (data: ContactForm) {
        const message = `
Bonjour,

Nouvelle demande depuis le site.

Matériel: ${data.material}
Format: ${data.format}
Dimensions: ${data.dimensions}
Type d'installation: ${data.installationStyle}

Description du projet:
${data.description}
        `.trim();

        // wa.me expects the number without "+"
        const phone = SEO.internationalPhone(BUSINESS.mobilePhone).slice(1);
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        return url;
    }
}