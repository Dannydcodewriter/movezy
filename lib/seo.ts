import type { Metadata } from "next";

// Per-page metadata: title, description, canonical URL and social preview.
// Page-level openGraph replaces the layout's completely, so every field is
// set here rather than relying on inheritance.
export function pageMeta({
	title,
	description,
	path,
	absoluteTitle = false,
	noindex = false,
}: {
	title: string;
	description: string;
	path: string;
	/** true = use the title as-is, without " | MOVEZY" appended */
	absoluteTitle?: boolean;
	noindex?: boolean;
}): Metadata {
	const fullTitle = absoluteTitle ? title : `${title} | MOVEZY`;
	// Shared preview image from app/opengraph-image.tsx
	const images = [
		{ url: "/opengraph-image", width: 1200, height: 630, alt: "MOVEZY: Movers & Cleaners Across Canada" },
	];
	return {
		title: absoluteTitle ? { absolute: title } : title,
		description,
		alternates: { canonical: path },
		openGraph: {
			type: "website",
			locale: "en_CA",
			siteName: "MOVEZY",
			url: path,
			title: fullTitle,
			description,
			images,
		},
		twitter: { card: "summary_large_image", title: fullTitle, description, images },
		...(noindex ? { robots: { index: false, follow: true } } : {}),
	};
}
