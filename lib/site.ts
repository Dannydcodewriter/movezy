// Business details used across the site: metadata, structured data,
// sitemap and contact links. Change them here and every page follows.

export const SITE_URL = (
	process.env.NEXT_PUBLIC_SITE_URL || "https://movezy.ca"
).replace(/\/$/, "");

export const BUSINESS = {
	name: "MOVEZY",
	legalName: "MOVEZY Inc.",
	tagline: "Movers & Cleaners Across Canada",
	phoneDisplay: "+1 647-697-7140",
	phoneHref: "tel:+16476977140",
	phoneE164: "+1-647-697-7140",
	email: "hello@movezy.ca",
	logo: "/images/logo-dark.png",
	// Add your Google Business Profile, Facebook, Instagram, etc. here once
	// they exist. Google uses these to connect the website to your brand.
	sameAs: [] as string[],
};

export const absoluteUrl = (path = "/") =>
	`${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
