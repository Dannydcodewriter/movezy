import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Truck, Sparkles } from "lucide-react";
import PageHero from "@/components/seo/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import MoveCleanSection from "@/components/sections/MoveCleanSection";
import CtaSection from "@/components/sections/CtaSection";
import { getLocation, locations } from "@/lib/locations";
import { movingServices, cleaningServices } from "@/lib/services";
import { serviceSeo } from "@/lib/service-seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

// One page per city, e.g. /locations/toronto
export const dynamicParams = false;

export function generateStaticParams() {
	return locations.map((l) => ({ city: l.slug }));
}

const titleFor = (city: string, code: string) =>
	`Movers & Cleaners in ${city}, ${code} | Free Quote in 30 Min`;

export async function generateMetadata({
	params,
}: {
	params: Promise<{ city: string }>;
}): Promise<Metadata> {
	const loc = getLocation((await params).city);
	if (!loc) return {};
	return pageMeta({
		title: titleFor(loc.city, loc.provinceCode),
		description: `Moving and cleaning in ${loc.city} by MOVEZY's own trained crews. Residential and office moves, move-out cleaning, deep cleaning and more. Free upfront quote.`,
		path: `/locations/${loc.slug}`,
	});
}

export default async function CityPage({
	params,
}: {
	params: Promise<{ city: string }>;
}) {
	const loc = getLocation((await params).city);
	if (!loc) notFound();
	const path = `/locations/${loc.slug}`;
	const others = locations.filter((l) => l.slug !== loc.slug);

	const groups = [
		{ label: "Moving", icon: Truck, items: movingServices, quote: "moving", tone: "text-amber-brand" },
		{ label: "Cleaning", icon: Sparkles, items: cleaningServices, quote: "cleaning", tone: "text-mint-dark" },
	] as const;

	return (
		<>
			<JsonLd
				data={[
					serviceSchema({
						name: `Moving and cleaning in ${loc.city}`,
						description: loc.intro,
						path,
						serviceType: "Moving and cleaning",
						area: { city: loc.city, provinceCode: loc.provinceCode },
					}),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "Locations", path: "/locations" },
						{ name: loc.city, path },
					]),
				]}
			/>

			<PageHero
				crumbs={[
					{ name: "Home", href: "/" },
					{ name: "Locations", href: "/locations" },
					{ name: loc.city, href: path },
				]}
				eyebrow={`📍 ${loc.city}, ${loc.province}`}
				title={`Movers & Cleaners in`}
				highlight={`${loc.city}.`}
				lead={loc.intro}
			/>

			{/* Services in this city */}
			<section className="py-24 px-6 bg-white">
				<div className="max-w-6xl mx-auto">
					<h2
						className="font-display font-black text-navy-800 text-center mb-3"
						style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}
					>
						Our Services in {loc.city}
					</h2>
					<p className="font-body text-slate-500 font-light text-center max-w-2xl mx-auto mb-12">
						Book a move, a clean, or both. One in-house team, one upfront quote.
					</p>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						{groups.map(({ label, icon: Icon, items, quote, tone }) => (
							<div key={label} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
								<h3 className="flex items-center gap-2 font-display font-bold text-navy-800 text-xl mb-5">
									<Icon size={20} className={tone} /> {label} in {loc.city}
								</h3>
								<ul className="flex flex-col divide-y divide-slate-200">
									{items
										.filter((s) => serviceSeo[s.id])
										.map((s) => (
											<li key={s.id}>
												<Link
													href={`/services/${serviceSeo[s.id].slug}`}
													className="group flex items-center justify-between gap-4 py-3.5"
												>
													<span>
														<span className="block font-body font-semibold text-navy-800 group-hover:text-sky-brand transition-colors">
															{s.title}
														</span>
														<span className="block font-body text-xs text-slate-500">{s.price}</span>
													</span>
													<ArrowRight
														size={15}
														className="text-slate-300 group-hover:text-sky-brand transition-colors flex-shrink-0"
													/>
												</Link>
											</li>
										))}
								</ul>
								<Link
									href={`/get-a-quote?service=${quote}`}
									className="mt-5 inline-flex items-center gap-2 font-body font-bold text-sm text-navy-800 hover:text-sky-brand"
								>
									Get a {label.toLowerCase()} quote in {loc.city} <ArrowRight size={14} />
								</Link>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Local know-how */}
			<section className="py-24 px-6 bg-slate-50 border-y border-slate-100">
				<div className="max-w-6xl mx-auto">
					<h2
						className="font-display font-black text-navy-800 text-center mb-12"
						style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}
					>
						Moving &amp; Cleaning in {loc.city}: What to Know
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-5">
						{loc.localNotes.map((n) => (
							<div key={n.title} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-card">
								<h3 className="font-display font-bold text-navy-800 text-lg mb-3">{n.title}</h3>
								<p className="font-body text-slate-500 text-sm leading-relaxed font-light">{n.text}</p>
							</div>
						))}
					</div>

					<div className="mt-14 text-center">
						<h3 className="font-body font-bold text-navy-800 mb-4">
							Areas we serve in and around {loc.city}
						</h3>
						<ul className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
							{loc.areas.map((a) => (
								<li
									key={a}
									className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-3.5 py-1.5 font-body text-sm text-navy-700"
								>
									<MapPin size={12} className="text-amber-brand" /> {a}
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<MoveCleanSection />

			<FaqSection faqs={loc.faqs} title={`Moving & Cleaning in ${loc.city}: FAQ`} />

			{/* Other cities */}
			<section className="py-16 px-6 bg-slate-50 border-t border-slate-100">
				<div className="max-w-5xl mx-auto text-center">
					<h2 className="font-display font-bold text-navy-800 text-xl mb-6">
						We also serve
					</h2>
					<div className="flex flex-wrap justify-center gap-3">
						{others.map((l) => (
							<Link
								key={l.slug}
								href={`/locations/${l.slug}`}
								className="bg-white border border-slate-200 rounded-full px-4 py-2 font-body text-sm font-semibold text-navy-700 hover:border-amber-brand hover:text-amber-dark transition-colors"
							>
								Movers in {l.city}
							</Link>
						))}
					</div>
				</div>
			</section>

			<CtaSection />
		</>
	);
}
