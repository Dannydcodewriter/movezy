import Link from "next/link";
import { ArrowRight, Phone, Check, ChevronRight } from "lucide-react";
import { BUSINESS } from "@/lib/site";

// Dark hero used by the service and city landing pages: breadcrumbs,
// keyword heading, short pitch and the two main conversion buttons.
export default function PageHero({
	crumbs,
	eyebrow,
	title,
	highlight,
	lead,
	quoteHref = "/get-a-quote",
	quoteLabel = "Get My Free Quote",
	tone = "amber",
}: {
	crumbs: { name: string; href: string }[];
	eyebrow: string;
	title: string;
	highlight?: string;
	lead: string;
	quoteHref?: string;
	quoteLabel?: string;
	tone?: "amber" | "mint";
}) {
	return (
		<section className="relative mesh-bg pt-36 sm:pt-40 pb-20 overflow-hidden">
			<div className="absolute inset-0 grid-pattern" />
			<div className="absolute -right-32 top-20 w-[480px] h-[480px] rounded-full blur-[130px] bg-mint-brand/15 pointer-events-none" />
			<div className="absolute -left-32 bottom-0 w-[480px] h-[480px] rounded-full blur-[130px] bg-amber-brand/10 pointer-events-none" />

			<div className="relative z-10 max-w-4xl mx-auto px-6 text-center animate-fade-up">
				<nav aria-label="Breadcrumb" className="mb-6">
					<ol className="flex flex-wrap items-center justify-center gap-1 font-body text-xs text-white/45">
						{crumbs.map((c, i) => (
							<li key={c.href} className="flex items-center gap-1">
								{i > 0 && <ChevronRight size={12} className="text-white/25" />}
								{i === crumbs.length - 1 ? (
									<span className="text-amber-brand" aria-current="page">
										{c.name}
									</span>
								) : (
									<Link href={c.href} className="hover:text-white transition-colors">
										{c.name}
									</Link>
								)}
							</li>
						))}
					</ol>
				</nav>

				<p className="inline-flex items-center gap-2 bg-white/5 border border-white/15 rounded-full px-4 py-1.5 mb-6 font-mono text-[0.68rem] font-medium text-white/80 uppercase tracking-[2px]">
					{eyebrow}
				</p>

				<h1
					className="font-display font-black text-white leading-tight mb-5"
					style={{ fontSize: "clamp(2.2rem, 5.5vw, 4rem)" }}
				>
					{title}
					{highlight && (
						<>
							{" "}
							<span
								className={`italic ${tone === "mint" ? "text-gradient-mint" : "text-gradient"}`}
							>
								{highlight}
							</span>
						</>
					)}
				</h1>

				<p className="font-body text-white/65 text-lg font-light leading-relaxed max-w-2xl mx-auto mb-9">
					{lead}
				</p>

				<div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
					<Link
						href={quoteHref}
						className={`w-full sm:w-auto font-body font-bold px-8 py-4 rounded-2xl inline-flex items-center justify-center gap-2 transition-colors ${
							tone === "mint"
								? "bg-mint-brand text-navy-900 hover:bg-mint-dark hover:text-white shadow-glow-mint"
								: "bg-amber-brand text-navy-800 hover:bg-amber-400 shadow-glow-amber"
						}`}
					>
						{quoteLabel} <ArrowRight size={17} />
					</Link>
					<a
						href={BUSINESS.phoneHref}
						className="w-full sm:w-auto font-body font-semibold px-7 py-4 rounded-2xl inline-flex items-center justify-center gap-2 border border-white/20 text-white hover:bg-white/10 transition-colors"
					>
						<Phone size={16} className="text-amber-brand" /> {BUSINESS.phoneDisplay}
					</a>
				</div>

				<ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-sm text-white/60">
					{["Free quote in 30 minutes", "In-house trained crews", "No hidden fees"].map(
						(t) => (
							<li key={t} className="flex items-center gap-1.5">
								<Check size={14} className="text-amber-brand" /> {t}
							</li>
						),
					)}
				</ul>
			</div>
		</section>
	);
}
