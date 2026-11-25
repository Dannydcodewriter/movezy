import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/seo/LegalPage";
import { pageMeta } from "@/lib/seo";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
	title: "Terms of Service",
	description:
		"The terms that apply when you use movezy.ca or book moving and cleaning services with MOVEZY: quotes, payments, rescheduling, responsibilities and claims.",
	path: "/terms-of-service",
});

const UPDATED = "November 25, 2026";

const Email = () => <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>;

const sections: LegalSection[] = [
	{
		id: "agreement",
		title: "About these terms",
		body: (
			<>
				<p>
					These Terms of Service (&quot;Terms&quot;) apply when you use
					movezy.ca or book moving or cleaning services with {BUSINESS.legalName}{" "}
					(&quot;MOVEZY&quot;, &quot;we&quot;, &quot;us&quot;). By requesting a
					quote, booking a service or using our website, you agree to these
					Terms.
				</p>
				<p>
					Your written quote or booking confirmation may include additional
					details for your specific job. If it conflicts with these Terms, the
					quote or confirmation applies.
				</p>
			</>
		),
	},
	{
		id: "services",
		title: "Our services",
		body: (
			<p>
				MOVEZY provides residential, commercial and long-distance moving,
				packing, storage and specialty item moving, as well as move-in and
				move-out, deep, regular home, office, post-renovation, and carpet and
				upholstery cleaning. Services are carried out by MOVEZY&apos;s own
				trained team. Availability depends on your location and the date you
				choose.
			</p>
		),
	},
	{
		id: "quotes",
		title: "Quotes",
		body: (
			<>
				<p>
					Quotes are free and come with no obligation. Your quote is based on
					the information you give us, such as home size, the items being
					moved, access (stairs, elevators, parking), distance, the cleaning
					required and any add-ons.
				</p>
				<p>
					If the job turns out to be different from what was described (for
					example more items, extra stops, restricted access or additional
					rooms to clean), the price may change. We will always explain the
					change and get your agreement before doing extra work.
				</p>
				<p>
					Prices shown on the website, such as &quot;From $249&quot;, are
					starting prices for guidance only. Your quote shows your actual
					price.
				</p>
			</>
		),
	},
	{
		id: "booking-payment",
		title: "Booking and payment",
		body: (
			<>
				<p>
					Your booking is confirmed once you accept your quote and pay the
					deposit stated in it. The remaining balance is due when the job is
					complete, using the payment methods listed in your confirmation.
				</p>
				<p>
					Prices are in Canadian dollars and applicable taxes (GST/HST/QST/PST)
					are added as required by law.
				</p>
			</>
		),
	},
	{
		id: "changes-cancellations",
		title: "Rescheduling and cancellations",
		body: (
			<p>
				If you need to change or cancel your booking, tell us as early as
				possible by email or phone. The rescheduling and cancellation terms
				for your booking, including whether your deposit can be refunded or
				moved to a new date, are set out in your quote or booking
				confirmation. If we ever need to reschedule because of severe weather,
				unsafe conditions or circumstances outside our control, we will
				contact you right away to find a new date, or refund your deposit if
				no suitable date works.
			</p>
		),
	},
	{
		id: "your-responsibilities",
		title: "Your responsibilities",
		body: (
			<>
				<p>To help your move or clean go smoothly, you agree to:</p>
				<ul>
					<li>give us accurate, complete information when requesting a quote;</li>
					<li>
						arrange access, including elevator bookings, loading docks,
						building permissions and parking for our truck where required;
					</li>
					<li>
						have you or an adult you authorize present at the start and end of
						the job;
					</li>
					<li>
						have items packed and ready if you have not booked our packing
						service;
					</li>
					<li>
						for cleaning, provide running water and electricity, and tell us
						about any delicate surfaces or special care instructions;
					</li>
					<li>
						point out any existing damage to your belongings or property
						before we start.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "excluded-items",
		title: "Items we cannot move",
		body: (
			<>
				<p>For safety and legal reasons, we do not transport:</p>
				<ul>
					<li>
						hazardous or flammable materials, such as propane tanks, gasoline,
						paint thinners, chemicals and fireworks;
					</li>
					<li>firearms, ammunition or anything illegal;</li>
					<li>perishable food, live animals or plants that could be harmed in transit.</li>
				</ul>
				<p>
					Please keep cash, jewellery, important documents, medication and
					other valuables or irreplaceable items with you during your move.
				</p>
			</>
		),
	},
	{
		id: "cleaning",
		title: "Cleaning services",
		body: (
			<p>
				We clean to the scope described in your quote. Some stains, odours,
				wear or damage may be permanent and cannot be fully removed; we will
				let you know if we find something like this. If you are not happy with
				any part of the clean, tell us right away and we will work with you to
				make it right.
			</p>
		),
	},
	{
		id: "damage-claims",
		title: "Care of your belongings and claims",
		body: (
			<>
				<p>
					Our team handles your belongings and property with care. Please
					check your items and your home when the job is finished. If anything
					is damaged or missing, tell us as soon as possible, and no later than
					7 days after the job, by emailing <Email /> with photos and a
					description.
				</p>
				<p>
					We will review every claim fairly. Unless the damage was caused by
					our negligence, we are not responsible for:
				</p>
				<ul>
					<li>items you packed yourself, where the packaging was not adequate;</li>
					<li>damage that existed before the job, or normal wear and tear;</li>
					<li>
						the internal workings of electronics and appliances that show no
						external damage;
					</li>
					<li>
						furniture made of particleboard or that was previously repaired,
						where it fails during normal handling;
					</li>
					<li>items that were left out of our care or excluded under these Terms.</li>
				</ul>
			</>
		),
	},
	{
		id: "liability",
		title: "Limitation of liability",
		body: (
			<p>
				To the extent permitted by law, our total liability for any claim
				related to a job is limited to the amount you paid for that job, and
				we are not liable for indirect losses such as lost income or
				inconvenience. Nothing in these Terms limits any rights you have under
				consumer protection laws that cannot be waived.
			</p>
		),
	},
	{
		id: "website",
		title: "Using our website",
		body: (
			<>
				<p>
					We work to keep the information on movezy.ca accurate and up to date,
					but it is provided for general information and may change without
					notice. Please do not misuse the website, for example by submitting
					false quote requests, attempting to disrupt it, or copying its
					content.
				</p>
				<p>
					The MOVEZY name, logo and website content belong to {BUSINESS.legalName}{" "}
					and may not be used without our permission. How we handle your
					personal information is explained in our{" "}
					<Link href="/privacy-policy">Privacy Policy</Link>.
				</p>
			</>
		),
	},
	{
		id: "governing-law",
		title: "Governing law",
		body: (
			<p>
				These Terms are governed by the laws of the Canadian province or
				territory where the service is performed and the federal laws of
				Canada that apply there.
			</p>
		),
	},
	{
		id: "changes",
		title: "Changes to these terms",
		body: (
			<p>
				We may update these Terms from time to time. The version in effect
				when you book applies to that booking. The &quot;Last updated&quot; date
				at the top shows when they last changed.
			</p>
		),
	},
	{
		id: "contact",
		title: "Contact us",
		body: (
			<p>
				Questions about these Terms? Email <Email /> or call{" "}
				<a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
			</p>
		),
	},
];

export default function TermsPage() {
	return (
		<LegalPage
			title="Terms of Service"
			updated={UPDATED}
			sections={sections}
			intro={
				<p>
					These terms explain how MOVEZY works with you, from your free quote
					to the day of your move or clean. We have kept them as clear as
					possible. If anything is unclear, just ask us before you book.
				</p>
			}
		/>
	);
}
