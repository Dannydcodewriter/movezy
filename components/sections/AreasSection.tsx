import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { locations } from "@/lib/locations";

// City links on the home page. Helps visitors and gives Google a direct
// path to every city page.
export default function AreasSection() {
	return (
		<section className="py-24 px-6 bg-white" id="areas">
			<div className="max-w-6xl mx-auto text-center">
				<p className="font-mono text-[0.7rem] uppercase tracking-[2px] text-sky-brand mb-3">
					🇨🇦 Where We Work
				</p>
				<h2
					className="font-display font-black text-navy-800 mb-4"
					style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}
				>
					Movers &amp; Cleaners Near You
				</h2>
				<p className="font-body text-slate-500 font-light max-w-2xl mx-auto mb-10">
					Our own trained crews serve these cities and the communities around
					them, plus long-distance moves between provinces.
				</p>
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
					{locations.map((l) => (
						<Link
							key={l.slug}
							href={`/locations/${l.slug}`}
							className="group flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-left hover:bg-white hover:border-amber-brand hover:shadow-card transition-all"
						>
							<MapPin size={15} className="text-amber-brand flex-shrink-0" />
							<span>
								<span className="block font-body font-bold text-sm text-navy-800">
									{l.city}
								</span>
								<span className="block font-body text-[0.7rem] text-slate-400">
									{l.province}
								</span>
							</span>
						</Link>
					))}
					<Link
						href="/services/long-distance-moving"
						className="group flex items-center gap-2 bg-navy-800 border border-navy-800 rounded-2xl px-4 py-3.5 text-left hover:bg-navy-700 transition-all"
					>
						<ArrowRight size={15} className="text-amber-brand flex-shrink-0" />
						<span>
							<span className="block font-body font-bold text-sm text-white">
								Long-Distance
							</span>
							<span className="block font-body text-[0.7rem] text-white/50">
								Across Canada
							</span>
						</span>
					</Link>
				</div>
			</div>
		</section>
	);
}
