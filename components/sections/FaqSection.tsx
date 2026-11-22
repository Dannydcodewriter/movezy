import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

// Accessible FAQ built on <details>, so answers are in the page HTML for
// Google and work without JavaScript. Also outputs FAQPage structured data.
export default function FaqSection({
	faqs,
	title = "Frequently Asked Questions",
	eyebrow = "FAQ",
	className = "bg-white",
}: {
	faqs: { q: string; a: string }[];
	title?: string;
	eyebrow?: string;
	className?: string;
}) {
	return (
		<section className={`py-24 px-6 ${className}`} id="faq">
			<JsonLd data={faqSchema(faqs)} />
			<div className="max-w-3xl mx-auto">
				<p className="font-mono text-[0.7rem] uppercase tracking-[2px] text-sky-brand text-center mb-3">
					{eyebrow}
				</p>
				<h2
					className="font-display font-black text-navy-800 text-center mb-12"
					style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}
				>
					{title}
				</h2>
				<div className="flex flex-col gap-3">
					{faqs.map((f) => (
						<details
							key={f.q}
							className="group bg-slate-50 border border-slate-200 rounded-2xl px-6 open:bg-white open:shadow-card"
						>
							<summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none font-body font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
								<h3 className="text-base">{f.q}</h3>
								<ChevronDown
									size={18}
									className="flex-shrink-0 text-slate-400 transition-transform group-open:rotate-180"
								/>
							</summary>
							<p className="font-body text-slate-500 text-[0.95rem] leading-relaxed font-light pb-5 -mt-1">
								{f.a}
							</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}
