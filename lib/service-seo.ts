// Search-focused content for each service page (/services/<slug>).
// Keyed by the service id in lib/services.ts.

export interface ServiceSeo {
	/** URL slug, written the way people search ("move-out-cleaning") */
	slug: string;
	/** Page heading, contains the main search phrase */
	h1: string;
	/** Browser tab / Google result title (" | MOVEZY" is added automatically) */
	metaTitle: string;
	/** Google result description, about 150 characters */
	metaDescription: string;
	/** Extra paragraphs under the heading */
	intro: string[];
	faqs: { q: string; a: string }[];
}

export const serviceSeo: Record<string, ServiceSeo> = {
	residential: {
		slug: "residential-moving",
		h1: "Residential Movers in Canada",
		metaTitle: "Residential Movers | House & Apartment Moving in Canada",
		metaDescription:
			"Trained in-house movers for houses, apartments and condos across Canada. Furniture wrapping, disassembly and elevator coordination. Free quote in 30 minutes.",
		intro: [
			"Moving home is about more than boxes. Our residential movers work for MOVEZY, not a subcontractor, so the crew that shows up is trained, background-checked and accountable to us.",
			"We wrap your furniture in moving blankets, protect floors and doorways, take apart and reassemble beds and tables, and coordinate condo elevators and parking. Add move-out cleaning and we leave your old place spotless on the same day.",
		],
		faqs: [
			{
				q: "How much do residential movers cost?",
				a: "Residential moves start from $249. Your exact price depends on home size, distance, access and add-ons. Request a free quote and our team replies with an itemized, upfront price, usually within 30 minutes.",
			},
			{
				q: "Do you move condos and apartments?",
				a: "Yes. We move studios, apartments, condos and houses of every size, and we schedule around your building's elevator booking and move-in rules.",
			},
			{
				q: "Can I book cleaning with my move?",
				a: "Yes. With Move + Clean, our cleaners make your old place landlord-ready once the truck is loaded, all on one quote.",
			},
		],
	},
	commercial: {
		slug: "commercial-moving",
		h1: "Commercial & Office Movers in Canada",
		metaTitle: "Office & Commercial Movers in Canada | After-Hours Moves",
		metaDescription:
			"Office, retail and commercial moves done on nights and weekends so your business keeps running. IT equipment, workstations and files handled with care.",
		intro: [
			"An office move should not cost you a week of business. Our commercial crews work evenings and weekends, so your team leaves on Friday and opens on Monday in the new space.",
			"We plan the move floor by floor, disassemble and rebuild workstations, handle IT equipment and files, and can clean both the old and new spaces as part of the same job.",
		],
		faqs: [
			{
				q: "Can you move our office over a weekend?",
				a: "Yes. We schedule commercial moves after hours and on weekends to avoid downtime.",
			},
			{
				q: "Do you move IT equipment and server rooms?",
				a: "Yes. Our crews pack and move computers, monitors and server equipment, and set up workstations at the new location.",
			},
			{
				q: "Can you clean our old office after the move?",
				a: "Yes. We offer office cleaning before and after a move so you can hand back the space in good condition.",
			},
		],
	},
	"long-distance": {
		slug: "long-distance-moving",
		h1: "Long-Distance Movers Across Canada",
		metaTitle: "Long-Distance Movers in Canada | Interprovincial Moving",
		metaDescription:
			"Moving to another province? Long-distance and interprovincial moves across Canada with binding quotes and flexible delivery windows. Free quote.",
		intro: [
			"Moving across provinces takes planning. We manage long-distance moves end to end, with one team responsible from the first box to delivery at your new home.",
			"You get a binding quote with a clear price before the move and a delivery window that fits your schedule. Add packing or cleaning at either end and it stays on the same booking.",
		],
		faqs: [
			{
				q: "How much does a long-distance move cost in Canada?",
				a: "Long-distance moves start from $899. The final price depends on distance, volume and services. Request a free quote for an upfront, binding price.",
			},
			{
				q: "Do you move between provinces?",
				a: "Yes. We handle interprovincial moves, for example from Ontario to Alberta.",
			},
			{
				q: "How long will delivery take?",
				a: "It depends on the distance. We agree a delivery window with you before the move and keep you updated along the way.",
			},
		],
	},
	packing: {
		slug: "packing-services",
		h1: "Professional Packing & Unpacking Services",
		metaTitle: "Packing & Unpacking Services in Canada | Professional Packers",
		metaDescription:
			"Professional packers who wrap fragile items, label every box by room and pack your whole home, or just the kitchen. Packing services from $149.",
		intro: [
			"Packing is the most time-consuming part of a move. Our packers bring professional materials and pack room by room, so everything arrives protected and easy to unpack.",
			"Choose full packing, or let us handle just the hard parts like the kitchen, artwork and fragile items. We can unpack at the other end too.",
		],
		faqs: [
			{
				q: "How much do packing services cost?",
				a: "Packing starts from $149, depending on how much we pack. Request a free quote for a clear price.",
			},
			{
				q: "Can you pack only part of my home?",
				a: "Yes. Partial packing is available, for example just the kitchen or fragile items.",
			},
			{
				q: "Do you bring the boxes and materials?",
				a: "Yes. Our packers bring professional materials, including wardrobe boxes and dish packs.",
			},
		],
	},
	storage: {
		slug: "storage",
		h1: "Moving & Storage Solutions",
		metaTitle: "Moving & Storage in Canada | Short & Long-Term Storage",
		metaDescription:
			"Need somewhere to keep your things between moves? Secure short- and long-term storage with pickup and delivery. Storage from $89 a month.",
		intro: [
			"Sometimes the dates do not line up. If your new place is not ready yet, or you are renovating or downsizing, we store your belongings until you need them.",
			"We pick up, store and deliver, so storage fits into your move instead of adding another company to coordinate.",
		],
		faqs: [
			{
				q: "How much does storage cost?",
				a: "Storage starts from $89 a month, depending on how much you store and for how long.",
			},
			{
				q: "Can you store my things between two moves?",
				a: "Yes. We can pick up from your old home, store your belongings and deliver them when your new place is ready.",
			},
			{
				q: "Is short-term storage available?",
				a: "Yes. We offer both short-term and long-term storage.",
			},
		],
	},
	specialty: {
		slug: "piano-specialty-moving",
		h1: "Piano & Specialty Item Movers",
		metaTitle: "Piano Movers & Specialty Item Moving in Canada",
		metaDescription:
			"Pianos, antiques, fine art, safes and pool tables moved by specialty crews with the right equipment, crating and care. Get a custom quote.",
		intro: [
			"Some items cannot be replaced. Our specialty crews move pianos, antiques, fine art, safes and pool tables with the right equipment and careful planning.",
			"We assess each item, crate or custom-pack where needed, and deliver it to exactly where it belongs in your new space.",
		],
		faqs: [
			{
				q: "Do you move pianos?",
				a: "Yes. We move upright and grand pianos with specialty equipment and trained crews.",
			},
			{
				q: "Can you crate artwork and antiques?",
				a: "Yes. We offer crating and custom packaging for fragile and valuable items.",
			},
			{
				q: "How is a specialty move priced?",
				a: "Specialty moves are quoted individually. Tell us about the item and access, and we send a custom quote.",
			},
		],
	},
	"move-in-out": {
		slug: "move-out-cleaning",
		h1: "Move-In & Move-Out Cleaning",
		metaTitle: "Move-Out Cleaning & Move-In Cleaning in Canada",
		metaDescription:
			"Landlord-ready move-out cleaning and fresh move-in cleaning by our own trained cleaners. Inside appliances, cabinets and closets. Book with your move.",
		intro: [
			"Getting your deposit back starts with a spotless unit. Our move-out cleaning follows a landlord-ready checklist: inside the fridge, oven and cabinets, baseboards, bathrooms and floors.",
			"Moving in? We clean your new home before your furniture arrives. Book it with your move and our cleaners work on the same schedule as our movers.",
		],
		faqs: [
			{
				q: "What is included in a move-out clean?",
				a: "Inside cabinets, drawers and closets, inside the fridge, oven and microwave, baseboards, doors and switches, bathrooms descaled and sanitized, and floors vacuumed and mopped.",
			},
			{
				q: "Can you clean on the same day as my move?",
				a: "Yes. With Move + Clean, our cleaners start once the truck is loaded, so the unit is ready when you hand over the keys.",
			},
			{
				q: "Do I need to be there during the clean?",
				a: "No. Many customers give us access and carry on with their move. Tell us how you would like to hand over access when you book.",
			},
		],
	},
	"deep-cleaning": {
		slug: "deep-cleaning",
		h1: "Deep Cleaning Services",
		metaTitle: "Deep Cleaning Services in Canada | Top-to-Bottom House Cleaning",
		metaDescription:
			"A top-to-bottom deep clean for homes that need a full reset: kitchen degreasing, tile and grout, vents, sills and behind furniture. Free quote.",
		intro: [
			"A deep clean reaches the places regular cleaning skips. We degrease the kitchen, scrub tile and grout, dust vents and fans, and clean behind and under furniture.",
			"It is ideal for spring cleaning, before guests arrive, before listing a home, or as a first visit before regular cleaning.",
		],
		faqs: [
			{
				q: "What is the difference between a deep clean and a regular clean?",
				a: "A deep clean covers built-up grime and hard-to-reach areas such as grout, vents, window tracks and behind furniture. A regular clean maintains a home that is already clean.",
			},
			{
				q: "How long does a deep clean take?",
				a: "It depends on the size and condition of the home. We give you an estimate with your quote.",
			},
			{
				q: "Do you clean inside appliances?",
				a: "Yes, on request. Let us know when you book.",
			},
		],
	},
	"home-cleaning": {
		slug: "house-cleaning",
		h1: "Regular House Cleaning Services",
		metaTitle: "House Cleaning Services in Canada | Weekly & Bi-Weekly Cleaners",
		metaDescription:
			"Weekly, bi-weekly or monthly house cleaning by reliable, background-checked cleaners. Kitchens, bathrooms, dusting and floors. Flexible scheduling.",
		intro: [
			"Come home to a clean house without spending your weekend on it. Choose weekly, bi-weekly or monthly visits from trained, background-checked cleaners.",
			"We clean kitchens and bathrooms, dust and wipe surfaces, vacuum and mop, make beds and change linens, and adjust to your preferences over time.",
		],
		faqs: [
			{
				q: "How often can I book house cleaning?",
				a: "Weekly, bi-weekly or monthly, or a one-time clean.",
			},
			{
				q: "Are your cleaners background-checked?",
				a: "Yes. Every cleaner on our team is background-checked and trained.",
			},
			{
				q: "Can I change my cleaning schedule?",
				a: "Yes. Scheduling is flexible. Contact us to change or pause your visits.",
			},
		],
	},
	"office-cleaning": {
		slug: "office-cleaning",
		h1: "Office & Commercial Cleaning",
		metaTitle: "Office Cleaning & Commercial Cleaning Services in Canada",
		metaDescription:
			"After-hours office and commercial cleaning scheduled around your business. Workstations, kitchens, washrooms and floors. Recurring contracts available.",
		intro: [
			"Your team and your customers notice a clean workplace. We clean offices, retail stores and commercial spaces after hours or on weekends, so there is no disruption.",
			"Choose a one-time clean or a recurring contract, and pair it with an office move when you relocate.",
		],
		faqs: [
			{
				q: "Do you clean offices after hours?",
				a: "Yes. We clean after hours and on weekends around your business.",
			},
			{
				q: "Do you offer recurring office cleaning?",
				a: "Yes. Recurring contracts are available on the schedule that suits you.",
			},
			{
				q: "How is commercial cleaning priced?",
				a: "Commercial cleaning is quoted by space and frequency. Tell us about your space for a custom quote.",
			},
		],
	},
	"post-construction": {
		slug: "post-renovation-cleaning",
		h1: "Post-Renovation & Construction Cleaning",
		metaTitle: "Post-Renovation Cleaning & Post-Construction Cleaning in Canada",
		metaDescription:
			"Fine dust, debris, paint specks and adhesive removed after a renovation or build, so your space is ready to live or work in. Custom quote.",
		intro: [
			"Renovation dust gets everywhere. We remove fine dust from every surface, clear debris and packaging, and take care of paint and adhesive spots.",
			"We finish with windows, frames and fixtures, then walk through the space with you so it is ready to use.",
		],
		faqs: [
			{
				q: "When should I book a post-renovation clean?",
				a: "Once the trades have finished their work. We can schedule it right after the final day of construction.",
			},
			{
				q: "Do you remove construction debris?",
				a: "We clean up debris and packaging left in the space. Tell us about large items or bins when you request a quote.",
			},
			{
				q: "How is it priced?",
				a: "Post-renovation cleaning is quoted per project, based on size and condition.",
			},
		],
	},
	"carpet-upholstery": {
		slug: "carpet-upholstery-cleaning",
		h1: "Carpet & Upholstery Cleaning",
		metaTitle: "Carpet Cleaning & Upholstery Cleaning in Canada",
		metaDescription:
			"Lift stains, odours, pet hair and allergens from carpets, rugs, sofas and chairs with fast-drying methods. Perfect before or after a move.",
		intro: [
			"Carpets and furniture hold on to dust, stains and odours. We clean carpets, area rugs, sofas and chairs, and treat stains, odours and pet hair.",
			"It is a great finish before you list your home, after you move out, or once your furniture is settled in the new place.",
		],
		faqs: [
			{
				q: "How long does carpet take to dry?",
				a: "We use fast-drying methods, so most carpets are dry within a few hours, depending on airflow and the carpet.",
			},
			{
				q: "Can you remove pet hair and odours?",
				a: "Yes. Pet hair removal and odour treatment are part of our service.",
			},
			{
				q: "Can I add carpet cleaning to a move-out clean?",
				a: "Yes. Add it to your move-out cleaning so everything is done in one visit.",
			},
		],
	},
};

export const seoFor = (id: string) => serviceSeo[id];
