import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/seo/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import CtaSection from "@/components/sections/CtaSection";
import { locations } from "@/lib/locations";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
	title: "Moving & Cleaning Locations Across Canada",
	description:
		"MOVEZY movers and cleaners serve Toronto, Vancouver, Montreal, Calgary, Ottawa, Edmonton, Winnipeg, Halifax and Victoria, plus long-distance moves across Canada.",
	path: "/locations",
});

export default function LocationsPage() {
	return (
		<>
			<JsonLd
				data={breadcrumbSchema([
					{ name: "Home", path: "/" },
					{ name: "Locations", path: "/locations" },
				])}
			/>
			<PageHero
				crumbs={[
					{ name: "Home", href: "/" },
					{ name: "Locations", href: "/locations" },
				]}
				eyebrow="🇨🇦 Coast to Coast"
				title="Movers & Cleaners"
				highlight="Across Canada."
				lead="Our own trained movers and cleaners serve these cities and the communities around them, with long-distance moves between provinces."
			/>
			<section className="py-24 px-6 bg-white">
				<div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{locations.map((l) => (
						<Link
							key={l.slug}
							href={`/locations/${l.slug}`}
							className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 hover:bg-white hover:border-amber-brand hover:shadow-card-hover transition-all"
						>
							<p className="flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[2px] text-slate-400 mb-2">
								<MapPin size={12} className="text-amber-brand" /> {l.province}
							</p>
							<h2 className="font-display font-bold text-navy-800 text-2xl mb-2">
								{l.city}
							</h2>
							<p className="font-body text-sm text-slate-500 font-light mb-4 line-clamp-2">
								{l.areas.slice(0, 5).join(" · ")}
							</p>
							<span className="font-body text-sm font-semibold text-sky-brand inline-flex items-center gap-1 group-hover:gap-2 transition-all">
								Movers &amp; cleaners in {l.city} <ArrowRight size={13} />
							</span>
						</Link>
					))}
				</div>
			</section>
			<CtaSection />
		</>
	);
}
