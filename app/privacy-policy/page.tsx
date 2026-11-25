import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/seo/LegalPage";
import { pageMeta } from "@/lib/seo";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
	title: "Privacy Policy",
	description:
		"How MOVEZY collects, uses and protects the personal information you share when you request a moving or cleaning quote.",
	path: "/privacy-policy",
});

const UPDATED = "November 25, 2026";

const Email = () => <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>;

const sections: LegalSection[] = [
	{
		id: "who-we-are",
		title: "Who we are",
		body: (
			<p>
				{BUSINESS.legalName} (&quot;MOVEZY&quot;, &quot;we&quot;, &quot;us&quot;) is a
				Canadian moving and cleaning company. This policy explains how we
				handle personal information collected through movezy.ca and when you
				contact us or book our services. We are responsible for the personal
				information under our control and have designated a Privacy Officer
				who is accountable for our compliance with this policy.
			</p>
		),
	},
	{
		id: "what-we-collect",
		title: "Information we collect",
		body: (
			<>
				<p>We only collect what we need to quote and deliver your service:</p>
				<ul>
					<li>
						<strong>Contact details:</strong> your name, email address and
						phone number.
					</li>
					<li>
						<strong>Job details:</strong> the addresses involved, your
						preferred date, home size, the type of move or cleaning, add-ons,
						and any notes you choose to share (for example elevator bookings,
						parking or special items).
					</li>
					<li>
						<strong>Communications:</strong> emails, calls and messages you
						exchange with us.
					</li>
					<li>
						<strong>Booking and payment records:</strong> what you booked, what
						you paid and when. Card payments are handled by our payment
						processor; we do not store full card numbers.
					</li>
					<li>
						<strong>Technical information:</strong> like most websites, our
						hosting provider automatically records basic technical data such
						as your IP address, browser type and the pages requested, for
						security and to keep the site running. We also use your IP
						address briefly to block spam on the quote form.
					</li>
				</ul>
				<p>
					Please do not include sensitive information (such as health or
					financial details) in the notes field.
				</p>
			</>
		),
	},
	{
		id: "how-we-use",
		title: "How we use your information",
		body: (
			<ul>
				<li>To prepare and send your quote, and to answer your questions.</li>
				<li>To schedule, plan and carry out your move or cleaning.</li>
				<li>To take payments and keep the business and tax records the law requires.</li>
				<li>To contact you about your booking, including changes and follow-up.</li>
				<li>To improve our services and keep our website secure.</li>
			</ul>
		),
	},
	{
		id: "consent",
		title: "Consent",
		body: (
			<>
				<p>
					By submitting a quote request, contacting us or booking a service,
					you consent to us collecting and using your information as described
					in this policy. We will ask for your consent again before using your
					information for any new purpose.
				</p>
				<p>
					We do not send marketing emails without your permission. You can
					withdraw your consent at any time by emailing <Email />, although we
					may then be unable to provide some services.
				</p>
			</>
		),
	},
	{
		id: "sharing",
		title: "Who we share it with",
		body: (
			<>
				<p>
					<strong>We never sell or rent your personal information.</strong> We
					share it only with trusted service providers who help us run the
					business, and only as much as they need:
				</p>
				<ul>
					<li>
						<strong>Website hosting</strong> (Vercel), which runs movezy.ca.
					</li>
					<li>
						<strong>Email delivery</strong> (Resend), which delivers quote
						requests from the website to our inbox, and our{" "}
						<strong>email provider</strong> (Hostinger), which hosts that inbox.
					</li>
					<li>
						<strong>Address suggestions</strong> (Photon by Komoot, using
						OpenStreetMap data). When you type an address in our forms, the
						text you type is sent to this service to suggest matching
						addresses. Your name and contact details are not sent.
					</li>
					<li>
						<strong>Payment processing</strong>, to take deposits and payments
						securely.
					</li>
				</ul>
				<p>
					These providers may only use your information to provide their
					services to us. We may also disclose information if required by law,
					or to protect our rights, our customers or our team.
				</p>
			</>
		),
	},
	{
		id: "outside-canada",
		title: "Storage outside Canada",
		body: (
			<p>
				Some of our service providers store or process information outside
				Canada, including in the United States and the European Union. While
				it is there, it may be subject to the laws of that country, and
				authorities there may be able to access it. We choose providers that
				protect personal information with safeguards comparable to ours.
			</p>
		),
	},
	{
		id: "retention",
		title: "How long we keep it",
		body: (
			<p>
				We keep quote requests that do not lead to a booking for as long as
				we need them to follow up, and generally no longer than two years.
				Records of completed bookings and payments are kept for as long as
				Canadian tax and business laws require (usually six years). After
				that, we securely delete or anonymize the information.
			</p>
		),
	},
	{
		id: "security",
		title: "How we protect it",
		body: (
			<p>
				Our website uses encrypted connections (HTTPS). Access to customer
				information is limited to team members who need it to do their jobs,
				and our accounts are password-protected. No method of transmission or
				storage is completely secure, but we take reasonable steps to protect
				your information from loss, theft and unauthorized access.
			</p>
		),
	},
	{
		id: "cookies",
		title: "Cookies and tracking",
		body: (
			<p>
				movezy.ca does not use advertising cookies, analytics trackers or
				tracking pixels, and we do not build profiles of visitors. If we add
				tools like these in future, we will update this policy first and ask
				for your consent where required.
			</p>
		),
	},
	{
		id: "your-rights",
		title: "Your rights",
		body: (
			<>
				<p>You can ask us to:</p>
				<ul>
					<li>tell you what personal information we hold about you and how we use it;</li>
					<li>give you a copy of it;</li>
					<li>correct anything that is inaccurate or incomplete;</li>
					<li>delete it, unless we must keep it by law;</li>
					<li>stop using it for a particular purpose.</li>
				</ul>
				<p>
					Email <Email /> with your request. We may need to confirm your
					identity first, and we will respond within 30 days.
				</p>
			</>
		),
	},
	{
		id: "children",
		title: "Children",
		body: (
			<p>
				Our services are intended for adults. We do not knowingly collect
				personal information from anyone under 18. If you believe a child has
				sent us information, contact us and we will delete it.
			</p>
		),
	},
	{
		id: "changes",
		title: "Changes to this policy",
		body: (
			<p>
				We may update this policy from time to time. The &quot;Last updated&quot;
				date at the top shows when it last changed. If we make significant
				changes, we will highlight them on this page.
			</p>
		),
	},
	{
		id: "contact",
		title: "Contact us",
		body: (
			<>
				<p>
					Questions or concerns about your privacy? Contact our Privacy
					Officer:
				</p>
				<p>
					<strong>{BUSINESS.legalName}, Attn: Privacy Officer</strong>
					<br />
					Email: <Email />
					<br />
					Phone: <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
				</p>
				<p>
					If you are not satisfied with our response, you can contact the
					Office of the Privacy Commissioner of Canada or the privacy
					commissioner in your province. See also our{" "}
					<Link href="/terms-of-service">Terms of Service</Link>.
				</p>
			</>
		),
	},
];

export default function PrivacyPolicyPage() {
	return (
		<LegalPage
			title="Privacy Policy"
			updated={UPDATED}
			sections={sections}
			intro={
				<p>
					Your privacy matters to us. This policy explains, in plain language,
					what information MOVEZY collects when you visit our website, request
					a quote or book a move or clean, how we use it, and the choices you
					have. In short: we collect only what we need to serve you, we never
					sell it, and you can ask us to see, correct or delete it at any time.
				</p>
			}
		/>
	);
}
