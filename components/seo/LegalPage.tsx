import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

// Shared layout for the Privacy Policy and Terms of Service: compact dark
// header, "on this page" list, then numbered sections.
export interface LegalSection {
	id: string;
	title: string;
	body: ReactNode;
}

export default function LegalPage({
	title,
	updated,
	intro,
	sections,
}: {
	title: string;
	updated: string;
	intro: ReactNode;
	sections: LegalSection[];
}) {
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
									{title}
								</span>
							</li>
						</ol>
					</nav>
					<h1
						className="font-display font-black text-white leading-tight mb-4"
						style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)" }}
					>
						{title}
					</h1>
					<p className="font-mono text-[0.72rem] uppercase tracking-[2px] text-white/50">
						Last updated: {updated}
					</p>
				</div>
			</section>

			<section className="bg-white px-6 py-16 sm:py-20">
				<div className="max-w-3xl mx-auto">
					<div className="font-body text-slate-600 leading-relaxed text-[1.02rem] mb-10 [&_p]:mb-4">
						{intro}
					</div>

					<nav
						aria-label="On this page"
						className="mb-14 rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-7"
					>
						<p className="font-body font-bold text-navy-800 text-sm uppercase tracking-wider mb-4">
							On this page
						</p>
						<ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 font-body text-sm">
							{sections.map((s, i) => (
								<li key={s.id}>
									<a
										href={`#${s.id}`}
										className="text-slate-600 hover:text-sky-brand transition-colors"
									>
										{i + 1}. {s.title}
									</a>
								</li>
							))}
						</ol>
					</nav>

					<div className="flex flex-col gap-12">
						{sections.map((s, i) => (
							<section key={s.id} id={s.id} className="scroll-mt-32">
								<h2 className="font-display font-bold text-navy-800 text-2xl mb-4">
									{i + 1}. {s.title}
								</h2>
								<div className="font-body text-slate-600 leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_li]:mb-1.5 [&_strong]:text-navy-800 [&_a]:text-sky-brand [&_a:hover]:underline">
									{s.body}
								</div>
							</section>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
