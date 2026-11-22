import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileQuoteBar from "@/components/layout/MobileQuoteBar";
import CustomCursor from "@/components/ui/CustomCursor";
import JsonLd from "@/components/seo/JsonLd";
import { MotionProvider, ScrollProgress } from "@/components/ui/motion";
import { SITE_URL } from "@/lib/site";
import { businessSchema, websiteSchema } from "@/lib/schema";

// Fonts are self-hosted by Next.js: no render-blocking request to Google
// Fonts, which makes the first paint faster (a Google ranking factor).
const playfair = Playfair_Display({
	subsets: ["latin"],
	weight: ["400", "600", "700", "900"],
	style: ["normal", "italic"],
	variable: "--font-playfair",
	display: "swap",
});
const dmSans = DM_Sans({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	variable: "--font-dm-sans",
	display: "swap",
});
const dmMono = DM_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-dm-mono",
	display: "swap",
});

const TITLE = "Movers & Cleaners in Canada | Free Quote in 30 Min | MOVEZY";
const DESCRIPTION =
	"MOVEZY is a Canadian moving and cleaning company with its own trained movers and cleaners. Home and office moves, move-out cleaning, deep cleaning and more. Get a free upfront quote in 30 minutes.";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: TITLE,
		template: "%s | MOVEZY",
	},
	description: DESCRIPTION,
	applicationName: "MOVEZY",
	keywords: [
		"movers Canada",
		"moving company Canada",
		"moving and cleaning company",
		"Toronto movers",
		"Vancouver movers",
		"Montreal movers",
		"Calgary movers",
		"Ottawa movers",
		"long distance movers Canada",
		"office movers",
		"move out cleaning",
		"move in cleaning",
		"deep cleaning services",
		"house cleaning",
		"office cleaning",
	],
	authors: [{ name: "MOVEZY Inc." }],
	creator: "MOVEZY Inc.",
	publisher: "MOVEZY Inc.",
	openGraph: {
		type: "website",
		locale: "en_CA",
		siteName: "MOVEZY",
		title: TITLE,
		description: DESCRIPTION,
	},
	twitter: {
		card: "summary_large_image",
		title: TITLE,
		description: DESCRIPTION,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
	},
	// Paste the code from Google Search Console / Bing Webmaster Tools into
	// these environment variables (on Vercel: Settings → Environment Variables).
	verification: {
		google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
		other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
			? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
			: undefined,
	},
	formatDetection: { telephone: true, email: true, address: false },
	category: "Moving and cleaning services",
};

export const viewport: Viewport = {
	themeColor: "#1B3A6B",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en-CA"
			className={`scroll-smooth ${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
		>
			<body className="font-body antialiased">
				<JsonLd data={[businessSchema(), websiteSchema()]} />
				<MotionProvider>
					<ScrollProgress />
					<CustomCursor />
					<Navbar />
					<main>{children}</main>
					<Footer />
					<MobileQuoteBar />
				</MotionProvider>
			</body>
		</html>
	);
}
