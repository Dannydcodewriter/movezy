import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin } from "lucide-react";
import PageHero from "@/components/seo/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import { allServices } from "@/lib/services";
import { serviceSeo } from "@/lib/service-seo";
import { locations } from "@/lib/locations";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

// One page per service, e.g. /services/move-out-cleaning
const findBySlug = (slug: string) => {
	const service = allServices.find((s) => serviceSeo[s.id]?.slug === slug);
	return service ? { service, seo: serviceSeo[service.id] } : undefined;
};

export const dynamicParams = false;

export function generateStaticParams() {
	return allServices
		.filter((s) => serviceSeo[s.id])
		.map((s) => ({ slug: serviceSeo[s.id].slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const found = findBySlug((await params).slug);
	if (!found) return {};
	const { seo } = found;
	return pageMeta({
		title: seo.metaTitle,
		description: seo.metaDescription,
		path: `/services/${seo.slug}`,
	});
}

export default async function ServicePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const found = findBySlug((await params).slug);
	if (!found) notFound();
	const { service, seo } = found;
	const isCleaning = service.category === "cleaning";
	const path = `/services/${seo.slug}`;
	const quoteHref = `/get-a-quote?service=${service.category}`;

	const related = allServices.filter(
		(s) => s.category === service.category && s.id !== service.id && serviceSeo[s.id],
	);
	// Cross-sell the other half of the business
	const pairWith = isCleaning
		? allServices.find((s) => s.id === "residential")
		: allServices.find((s) => s.id === "move-in-out");

	return (
		<>
			<JsonLd
				data={[
					serviceSchema({
						name: seo.h1,
						description: seo.metaDescription,
						path,
						serviceType: service.title,
					}),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "Services", path: "/services" },
						{ name: service.title, path },
					]),
				]}
			/>

			<PageHero
				crumbs={[
					{ name: "Home", href: "/" },
					{ name: "Services", href: "/services" },
					{ name: service.title, href: path },
				]}
				eyebrow={isCleaning ? "✨ Cleaning Services" : "🚛 Moving Services"}
				title={seo.h1}
				lead={service.short}
				quoteHref={quoteHref}
				quoteLabel={isCleaning ? "Get My Free Cleaning Quote" : "Get My Free Moving Quote"}
				tone={isCleaning ? "mint" : "amber"}
			/>

			{/* Details */}
			<section className="py-24 px-6 bg-white">
				<div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
					<div className="relative rounded-3xl overflow-hidden shadow-card-xl aspect-[4/3] bg-slate-100">
						{service.image && (
							<Image
								src={service.image}
								alt={`${service.title} service in Canada`}
								fill
								sizes="(min-width: 1024px) 560px, 100vw"
								className="object-cover"
								priority
							/>
						)}
						<div className="absolute bottom-4 right-4 bg-black/45 backdrop-blur-sm text-white font-body font-bold px-4 py-2 rounded-xl border border-white/15">
							{service.price}
						</div>
					</div>

					<div>
						<h2
							className="font-display font-black text-navy-800 mb-5"
							style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}
						>
							{service.title} by MOVEZY
						</h2>
						<p className="font-body text-slate-600 leading-relaxed mb-4">{service.desc}</p>
						{seo.intro.map((p) => (
							<p key={p} className="font-body text-slate-500 leading-relaxed font-light mb-4">
								{p}
							</p>
						))}

						<h3 className="font-body font-bold text-navy-800 mt-8 mb-4">What&apos;s included</h3>
						<ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-9">
							{service.features.map((f) => (
								<li key={f} className="flex items-start gap-2.5 font-body text-sm text-navy-700">
									<span
										className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
											isCleaning ? "bg-mint-light text-mint-dark" : "bg-green-50 text-green-600"
										}`}
									>
										<Check size={12} strokeWidth={3} />
									</span>
									{f}
								</li>
							))}
						</ul>

						<Link
							href={quoteHref}
							className={`font-body font-bold px-7 py-3.5 rounded-xl inline-flex items-center gap-2 transition-colors ${
								isCleaning
									? "bg-mint-brand text-navy-900 hover:bg-mint-dark hover:text-white"
									: "bg-amber-brand text-navy-800 hover:bg-amber-400"
							}`}
						>
							Get a Free Quote <ArrowRight size={16} />
						</Link>
					</div>
				</div>
			</section>

			{/* Move + Clean cross-sell */}
			{pairWith && serviceSeo[pairWith.id] && (
				<section className="px-6 pb-24 bg-white">
					<div className="max-w-6xl mx-auto rounded-4xl bg-navy-800 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
						<div>
							<p className="font-mono text-[0.7rem] uppercase tracking-[2px] text-mint-brand mb-2">
								🚛 + ✨ Move + Clean
							</p>
							<h2 className="font-display font-bold text-white text-2xl sm:text-3xl mb-2">
								{isCleaning ? "Moving too? We do that as well." : "Need it cleaned too?"}
							</h2>
							<p className="font-body text-white/60 font-light max-w-xl">
								{isCleaning
									? "Our own movers and cleaners work on one schedule, so your move and your clean come with one quote and one invoice."
									: "Add move-in or move-out cleaning. Our cleaners start once the truck is loaded, on the same booking."}
							</p>
						</div>
						<Link
							href={`/services/${serviceSeo[pairWith.id].slug}`}
							className="shrink-0 font-body font-bold px-6 py-3.5 rounded-xl inline-flex items-center gap-2 bg-white text-navy-800 hover:bg-amber-brand transition-colors"
						>
							{pairWith.title} <ArrowRight size={16} />
						</Link>
					</div>
				</section>
			)}

			{/* Cities */}
			<section className="py-20 px-6 bg-slate-50 border-y border-slate-100">
				<div className="max-w-5xl mx-auto text-center">
					<h2
						className="font-display font-black text-navy-800 mb-3"
						style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
					>
						{service.title} Across Canada
					</h2>
					<p className="font-body text-slate-500 font-light mb-8">
						Available in these cities and the communities around them.
					</p>
					<div className="flex flex-wrap justify-center gap-3">
						{locations.map((l) => (
							<Link
								key={l.slug}
								href={`/locations/${l.slug}`}
								className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-4 py-2 font-body text-sm font-semibold text-navy-700 hover:border-amber-brand hover:text-amber-dark transition-colors"
							>
								<MapPin size={13} className="text-amber-brand" />
								{l.city}, {l.provinceCode}
							</Link>
						))}
					</div>
				</div>
			</section>

			<FaqSection faqs={seo.faqs} title={`${service.title}: Common Questions`} />

			{/* Related services */}
			<section className="py-20 px-6 bg-slate-50 border-t border-slate-100">
				<div className="max-w-6xl mx-auto">
					<h2 className="font-display font-black text-navy-800 text-2xl sm:text-3xl mb-8 text-center">
						More {isCleaning ? "Cleaning" : "Moving"} Services
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
						{related.map((s) => (
							<Link
								key={s.id}
								href={`/services/${serviceSeo[s.id].slug}`}
								className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-amber-brand hover:shadow-card transition-all"
							>
								<p className="font-body font-bold text-navy-800 mb-1">{s.title}</p>
								<p className="font-body text-xs text-slate-500 mb-3">{s.price}</p>
								<span className="font-body text-sm font-semibold text-sky-brand inline-flex items-center gap-1 group-hover:gap-2 transition-all">
									Learn more <ArrowRight size={13} />
								</span>
							</Link>
						))}
					</div>
				</div>
			</section>

			<CtaSection />
		</>
	);
}
