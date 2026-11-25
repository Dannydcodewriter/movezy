import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Truck, Sparkles, MapPin, FileText, House } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { movingServices, cleaningServices } from "@/lib/services";
import { serviceSeo } from "@/lib/service-seo";
import { locations } from "@/lib/locations";

// Human-readable sitemap. Built from the same data as the pages, so new
// services and cities appear here automatically. (The XML version for
// search engines lives at /sitemap.xml.)
export const metadata: Metadata = pageMeta({
	title: "Sitemap",
	description:
		"Every page on movezy.ca: moving and cleaning services, the cities we serve, free quotes and company information.",
	path: "/site-map",
});

const serviceLinks = (list: typeof movingServices) =>
	list
		.filter((s) => serviceSeo[s.id])
		.map((s) => ({ label: s.title, href: `/services/${serviceSeo[s.id].slug}` }));

const groups = [
	{
		title: "Main Pages",
		icon: House,
		links: [
			{ label: "Home", href: "/" },
			{ label: "Get a Free Quote", href: "/get-a-quote" },
			{ label: "All Services", href: "/services" },
			{ label: "How It Works", href: "/#how-it-works" },
			{ label: "About Us", href: "/about" },
			{ label: "Customer Reviews", href: "/reviews" },
			{ label: "Frequently Asked Questions", href: "/#faq" },
		],
	},
	{ title: "Moving Services", icon: Truck, links: serviceLinks(movingServices) },
	{ title: "Cleaning Services", icon: Sparkles, links: serviceLinks(cleaningServices) },
	{
		title: "Locations",
		icon: MapPin,
		links: [
			{ label: "All Locations", href: "/locations" },
			...locations.map((l) => ({
				label: `${l.city}, ${l.provinceCode}`,
				href: `/locations/${l.slug}`,
			})),
		],
	},
	{
		title: "Legal",
		icon: FileText,
		links: [
			{ label: "Privacy Policy", href: "/privacy-policy" },
			{ label: "Terms of Service", href: "/terms-of-service" },
		],
	},
];

export default function SiteMapPage() {
	return (
		<>
			<section className="relative mesh-bg pt-36 sm:pt-40 pb-16 overflow-hidden">
				<div className="absolute inset-0 grid-pattern" />
				<div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
					<nav aria-label="Breadcrumb" className="mb-5">
						<ol className="flex items-center justify-center gap-1 font-body text-xs text-white/45">
							<li>
								<Link href="/" className="hover:text-white transition-colors">
									Home
								</Link>
							</li>
							<li className="flex items-center gap-1">
								<ChevronRight size={12} className="text-white/25" />
								<span className="text-amber-brand" aria-current="page">
									Sitemap
								</span>
							</li>
						</ol>
					</nav>
					<h1
						className="font-display font-black text-white leading-tight mb-4"
						style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)" }}
					>
						Sitemap
					</h1>
					<p className="font-body text-white/60 font-light">
						Every page on movezy.ca, in one place.
					</p>
				</div>
			</section>

			<section className="bg-white px-6 py-16 sm:py-20">
				<div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{groups.map(({ title, icon: Icon, links }) => (
						<div key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
							<h2 className="flex items-center gap-2 font-display font-bold text-navy-800 text-xl mb-5">
								<Icon size={19} className="text-amber-brand" /> {title}
							</h2>
							<ul className="flex flex-col gap-2.5">
								{links.map((l) => (
									<li key={l.href}>
										<Link
											href={l.href}
											className="group inline-flex items-center gap-1.5 font-body text-[0.95rem] text-slate-600 hover:text-sky-brand transition-colors"
										>
											<ChevronRight
												size={14}
												className="text-slate-300 group-hover:text-sky-brand transition-colors"
											/>
											{l.label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>
		</>
	);
}
