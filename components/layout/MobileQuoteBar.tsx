"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/site";

// Sticky "Call / Free Quote" bar on phones. Appears once the visitor
// scrolls past the hero, so a quote is always one tap away.
export default function MobileQuoteBar() {
	const pathname = usePathname();
	const [show, setShow] = useState(false);

	useEffect(() => {
		const onScroll = () => setShow(window.scrollY > 500);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	if (pathname.startsWith("/get-a-quote")) return null;

	return (
		<>
			{/* Keeps the end of the footer from hiding behind the bar */}
			<div className="h-20 lg:hidden bg-navy-950" aria-hidden />
			<AnimatePresence>
				{show && (
					<motion.div
						initial={{ y: 100 }}
						animate={{ y: 0 }}
						exit={{ y: 100 }}
						transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
						className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-[0_-8px_30px_rgba(13,35,71,0.12)] flex gap-2"
					>
						<a
							href={BUSINESS.phoneHref}
							aria-label={`Call MOVEZY at ${BUSINESS.phoneDisplay}`}
							className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-slate-200 font-body font-bold text-sm text-navy-800"
						>
							<Phone size={16} className="text-amber-brand" /> Call
						</a>
						<Link
							href="/get-a-quote"
							className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber-brand font-body font-bold text-sm text-navy-800"
						>
							Get My Free Quote <ArrowRight size={16} />
						</Link>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
