// Structured data (schema.org JSON-LD). Google reads this to understand
// what MOVEZY is, what it offers and where.
import { BUSINESS, SITE_URL, absoluteUrl, socialLinks } from "./site";
import { locations } from "./locations";

export const BUSINESS_ID = `${SITE_URL}/#business`;

export function businessSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "MovingCompany",
		"@id": BUSINESS_ID,
		name: BUSINESS.name,
		legalName: BUSINESS.legalName,
		description:
			"Canadian moving and cleaning company with in-house, trained movers and cleaners. Residential, commercial and long-distance moving, packing, storage, and move-in/move-out, deep, home, office and post-renovation cleaning.",
		url: SITE_URL,
		logo: absoluteUrl(BUSINESS.logo),
		image: absoluteUrl("/opengraph-image"),
		telephone: BUSINESS.phoneE164,
		email: BUSINESS.email,
		priceRange: "$$",
		areaServed: [
			{ "@type": "Country", name: "Canada" },
			...locations.map((l) => ({
				"@type": "City",
				name: `${l.city}, ${l.provinceCode}`,
			})),
		],
		knowsLanguage: ["en", "fr"],
		contactPoint: {
			"@type": "ContactPoint",
			telephone: BUSINESS.phoneE164,
			email: BUSINESS.email,
			contactType: "customer service",
			areaServed: "CA",
			availableLanguage: ["English", "French"],
		},
		...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.url) } : {}),
	};
}

export function websiteSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${SITE_URL}/#website`,
		name: BUSINESS.name,
		url: SITE_URL,
		inLanguage: "en-CA",
		publisher: { "@id": BUSINESS_ID },
	};
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((it, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: it.name,
			item: absoluteUrl(it.path),
		})),
	};
}

export function faqSchema(faqs: { q: string; a: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: { "@type": "Answer", text: f.a },
		})),
	};
}

export function serviceSchema(opts: {
	name: string;
	description: string;
	path: string;
	serviceType: string;
	area?: { city: string; provinceCode: string };
}) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		name: opts.name,
		description: opts.description,
		url: absoluteUrl(opts.path),
		serviceType: opts.serviceType,
		provider: { "@id": BUSINESS_ID },
		areaServed: opts.area
			? { "@type": "City", name: `${opts.area.city}, ${opts.area.provinceCode}` }
			: { "@type": "Country", name: "Canada" },
	};
}
