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
	// Paste each profile's full URL once it exists (e.g.
	// "https://www.instagram.com/movezy.ca"). Filled-in ones appear as icons
	// in the footer, and Google uses them to connect the site to your brand.
	social: {
		googleBusiness: "",
		facebook: "",
		instagram: "",
		tiktok: "",
		linkedin: "",
		youtube: "",
		x: "",
	},
};

export const SOCIAL_LABELS: Record<keyof typeof BUSINESS.social, string> = {
	googleBusiness: "G",
	facebook: "f",
	instagram: "IG",
	tiktok: "TT",
	linkedin: "in",
	youtube: "▶",
	x: "𝕏",
};

export const socialLinks = (
	Object.entries(BUSINESS.social) as [keyof typeof BUSINESS.social, string][]
)
	.filter(([, url]) => url)
	.map(([key, url]) => ({ key, url, label: SOCIAL_LABELS[key] }));

export const absoluteUrl = (path = "/") =>
	`${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
