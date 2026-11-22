// Cities MOVEZY serves. Each one gets its own page at /locations/<slug>,
// which is what lets the site rank for searches like "movers in Toronto"
// or "move out cleaning Calgary".
//
// To add a city: copy one block, change the details, and the page, sitemap
// and footer link are created automatically.

export interface LocationFaq {
	q: string;
	a: string;
}

export interface Location {
	slug: string;
	city: string;
	province: string;
	provinceCode: string;
	/** Nearby neighbourhoods and towns we also cover */
	areas: string[];
	intro: string;
	/** Local know-how that makes the page genuinely useful */
	localNotes: { title: string; text: string }[];
	faqs: LocationFaq[];
}

export const locations: Location[] = [
	{
		slug: "toronto",
		city: "Toronto",
		province: "Ontario",
		provinceCode: "ON",
		areas: [
			"Downtown Toronto",
			"North York",
			"Scarborough",
			"Etobicoke",
			"East York",
			"Mississauga",
			"Brampton",
			"Vaughan",
			"Markham",
			"Richmond Hill",
			"Oakville",
		],
		intro:
			"MOVEZY is a Toronto moving and cleaning company with its own trained crews. Whether you are moving out of a downtown condo, into a family home in North York, or relocating an office in Mississauga, we handle the move, the clean, or both, on one schedule with one upfront quote.",
		localNotes: [
			{
				title: "Condo moves, handled",
				text: "Most Toronto condos require a booked service elevator, a move-in deposit and a set time window. Tell us your building and we plan the crew and truck around your booking.",
			},
			{
				title: "Move-out cleaning for your landlord",
				text: "Getting a rental deposit back in Toronto usually means a spotless unit. Our cleaners work from a landlord-ready checklist: inside appliances, cupboards, baseboards and bathrooms.",
			},
			{
				title: "Across the GTA",
				text: "From Scarborough to Etobicoke and out to Mississauga, Brampton, Vaughan and Markham, our crews cover the whole Greater Toronto Area.",
			},
		],
		faqs: [
			{
				q: "Do you move condos in downtown Toronto?",
				a: "Yes. Condo moves are a big part of our Toronto work. Book your building's service elevator, tell us the time slot, and we schedule the crew to fit it.",
			},
			{
				q: "Can you clean my old apartment on the same day as my move?",
				a: "Yes. With a Move + Clean booking, our cleaners start once the truck is loaded, so your old place is landlord-ready when you hand over the keys.",
			},
			{
				q: "Do you serve the rest of the GTA?",
				a: "Yes. We cover Toronto, North York, Scarborough, Etobicoke, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Oakville and surrounding areas.",
			},
		],
	},
	{
		slug: "vancouver",
		city: "Vancouver",
		province: "British Columbia",
		provinceCode: "BC",
		areas: [
			"Downtown Vancouver",
			"Kitsilano",
			"Mount Pleasant",
			"Burnaby",
			"Richmond",
			"Surrey",
			"North Vancouver",
			"West Vancouver",
			"Coquitlam",
			"New Westminster",
		],
		intro:
			"MOVEZY provides moving and cleaning in Vancouver and across Metro Vancouver with its own trained movers and cleaners. Strata towers, character homes and offices: we plan the move, clean the space, and give you one clear price before we start.",
		localNotes: [
			{
				title: "Strata rules and elevator bookings",
				text: "Vancouver strata buildings often have strict move hours, elevator bookings and move-in fees. Share your building's rules and we work within them.",
			},
			{
				title: "Rain-ready moves",
				text: "Wet weather is part of moving here. Our crews protect floors, entryways and your furniture so rain stays outside.",
			},
			{
				title: "Metro Vancouver coverage",
				text: "We serve Vancouver, Burnaby, Richmond, Surrey, the North Shore, Coquitlam and New Westminster.",
			},
		],
		faqs: [
			{
				q: "Do you handle strata building moves in Vancouver?",
				a: "Yes. Tell us your building's move hours and elevator booking, and we schedule the crew and truck around them.",
			},
			{
				q: "Do you offer move-out cleaning in Vancouver?",
				a: "Yes. Our cleaners leave your rental spotless for inspection, and you can book it together with your move.",
			},
			{
				q: "Which areas around Vancouver do you cover?",
				a: "Vancouver, Burnaby, Richmond, Surrey, North and West Vancouver, Coquitlam, New Westminster and surrounding areas.",
			},
		],
	},
	{
		slug: "montreal",
		city: "Montreal",
		province: "Quebec",
		provinceCode: "QC",
		areas: [
			"Plateau-Mont-Royal",
			"Rosemont",
			"Verdun",
			"Westmount",
			"Côte-des-Neiges",
			"Ville-Marie",
			"West Island",
			"Laval",
			"Longueuil",
			"Brossard",
		],
		intro:
			"MOVEZY offers moving and cleaning in Montreal, in English and French, with its own trained crews. From walk-up plexes in the Plateau to condos downtown and family homes in Laval, we move you and leave both places clean.",
		localNotes: [
			{
				title: "Book early for July 1",
				text: "Many Quebec leases end on June 30, which makes July 1 the busiest moving day of the year. Request your quote early to secure your date.",
			},
			{
				title: "Walk-ups and outdoor staircases",
				text: "Montreal's plexes often mean narrow, winding outdoor stairs. Our movers plan for them, protect your furniture and take the time to do it safely.",
			},
			{
				title: "Service in English and French",
				text: "Our team serves customers in both languages, from your first quote to the final walkthrough.",
			},
		],
		faqs: [
			{
				q: "Are you available around July 1 in Montreal?",
				a: "Yes, but it is the busiest period of the year. Request your quote as early as possible to lock in your date.",
			},
			{
				q: "Do you serve customers in French?",
				a: "Yes. We serve Montreal customers in English and French.",
			},
			{
				q: "Do you also clean apartments in Montreal?",
				a: "Yes. We offer move-in and move-out cleaning, deep cleaning and regular home cleaning, and you can combine cleaning with your move.",
			},
		],
	},
	{
		slug: "calgary",
		city: "Calgary",
		province: "Alberta",
		provinceCode: "AB",
		areas: [
			"Downtown Calgary",
			"Beltline",
			"NW Calgary",
			"SW Calgary",
			"NE Calgary",
			"SE Calgary",
			"Airdrie",
			"Cochrane",
			"Chestermere",
			"Okotoks",
		],
		intro:
			"MOVEZY provides moving and cleaning in Calgary with its own trained movers and cleaners. Whether it is a house move in the suburbs, a downtown condo or an office, we take care of the move, the clean, or both.",
		localNotes: [
			{
				title: "Winter moves done right",
				text: "Calgary moves happen in every season. In winter our crews protect floors from snow and salt and keep fragile items safe from the cold.",
			},
			{
				title: "Homes of every size",
				text: "From suburban family homes with garages full of gear to downtown condos, we size the crew and truck to the job.",
			},
			{
				title: "Calgary and area",
				text: "We serve all quadrants of Calgary plus Airdrie, Cochrane, Chestermere and Okotoks.",
			},
		],
		faqs: [
			{
				q: "Do you move in winter in Calgary?",
				a: "Yes. We move year-round and take extra care with floors and cold-sensitive items during winter moves.",
			},
			{
				q: "Do you offer house cleaning in Calgary?",
				a: "Yes. We offer move-in and move-out cleaning, deep cleaning, regular home cleaning and office cleaning.",
			},
			{
				q: "Do you serve Airdrie and Cochrane?",
				a: "Yes. We cover Calgary and nearby communities including Airdrie, Cochrane, Chestermere and Okotoks.",
			},
		],
	},
	{
		slug: "ottawa",
		city: "Ottawa",
		province: "Ontario",
		provinceCode: "ON",
		areas: [
			"Centretown",
			"The Glebe",
			"Westboro",
			"Kanata",
			"Orléans",
			"Nepean",
			"Barrhaven",
			"Gloucester",
			"Gatineau",
		],
		intro:
			"MOVEZY offers moving and cleaning in Ottawa with its own trained crews. Apartments in Centretown, family homes in Kanata and Barrhaven, offices downtown: we handle the move and the clean with one upfront price.",
		localNotes: [
			{
				title: "Ottawa and Gatineau",
				text: "Moving across the river? We handle moves between Ottawa and Gatineau as well as within the city.",
			},
			{
				title: "Office relocations",
				text: "We move offices and clean them before and after, planned around your team so business keeps running.",
			},
			{
				title: "Suburbs and downtown",
				text: "We cover Centretown, the Glebe, Westboro, Kanata, Orléans, Nepean, Barrhaven and Gloucester.",
			},
		],
		faqs: [
			{
				q: "Do you move between Ottawa and Gatineau?",
				a: "Yes. We handle moves within Ottawa and between Ottawa and Gatineau.",
			},
			{
				q: "Do you clean offices in Ottawa?",
				a: "Yes. We offer office and commercial cleaning, including cleaning before or after an office move.",
			},
			{
				q: "How fast can I get a quote in Ottawa?",
				a: "Send your details online and our team usually replies with an upfront quote within 30 minutes.",
			},
		],
	},
	{
		slug: "edmonton",
		city: "Edmonton",
		province: "Alberta",
		provinceCode: "AB",
		areas: [
			"Downtown Edmonton",
			"Oliver",
			"Strathcona",
			"Windermere",
			"Terwillegar",
			"St. Albert",
			"Sherwood Park",
			"Spruce Grove",
			"Leduc",
		],
		intro:
			"MOVEZY provides moving and cleaning in Edmonton with its own trained movers and cleaners. Apartments, family homes and offices across the city and surrounding communities, with one clear quote for the move, the clean, or both.",
		localNotes: [
			{
				title: "Prepared for the cold",
				text: "Edmonton winters are serious. Our crews protect your floors and wrap cold-sensitive items so they arrive safe.",
			},
			{
				title: "Move-out cleaning",
				text: "Leaving a rental? Our cleaners get it inspection-ready so you can hand over the keys with confidence.",
			},
			{
				title: "Edmonton region",
				text: "We serve Edmonton plus St. Albert, Sherwood Park, Spruce Grove and Leduc.",
			},
		],
		faqs: [
			{
				q: "Do you move in winter in Edmonton?",
				a: "Yes. We move year-round and take extra care with floors and cold-sensitive belongings in winter.",
			},
			{
				q: "Do you serve St. Albert and Sherwood Park?",
				a: "Yes. We cover Edmonton and nearby communities including St. Albert, Sherwood Park, Spruce Grove and Leduc.",
			},
			{
				q: "Can I book moving and cleaning together?",
				a: "Yes. A Move + Clean booking gives you one team, one schedule and one quote.",
			},
		],
	},
	{
		slug: "winnipeg",
		city: "Winnipeg",
		province: "Manitoba",
		provinceCode: "MB",
		areas: [
			"Downtown Winnipeg",
			"Osborne Village",
			"St. Boniface",
			"St. Vital",
			"Transcona",
			"River Heights",
			"Charleswood",
			"Fort Garry",
		],
		intro:
			"MOVEZY offers moving and cleaning in Winnipeg with its own trained crews. From apartments in Osborne Village to homes in St. Vital and Charleswood, we move you, clean up, and give you one upfront price.",
		localNotes: [
			{
				title: "All-season moving",
				text: "Winnipeg winters do not stop moves. Our crews protect floors and keep your belongings safe from the cold.",
			},
			{
				title: "Homes and apartments",
				text: "From older character homes to new builds and apartment blocks, we plan each move around the building.",
			},
			{
				title: "Across the city",
				text: "We serve downtown, Osborne Village, St. Boniface, St. Vital, Transcona, River Heights, Charleswood and Fort Garry.",
			},
		],
		faqs: [
			{
				q: "Do you move in winter in Winnipeg?",
				a: "Yes. We move year-round and take extra care in cold weather.",
			},
			{
				q: "Do you offer deep cleaning in Winnipeg?",
				a: "Yes. We offer deep cleaning, move-in and move-out cleaning, regular home cleaning and office cleaning.",
			},
			{
				q: "How do I get a quote?",
				a: "Fill in our quick online form. Our team usually replies with an upfront quote within 30 minutes.",
			},
		],
	},
	{
		slug: "halifax",
		city: "Halifax",
		province: "Nova Scotia",
		provinceCode: "NS",
		areas: [
			"Downtown Halifax",
			"South End",
			"North End",
			"Clayton Park",
			"Dartmouth",
			"Bedford",
			"Sackville",
			"Cole Harbour",
		],
		intro:
			"MOVEZY provides moving and cleaning in Halifax with its own trained movers and cleaners. Downtown apartments, South End homes and houses across Dartmouth and Bedford: one team for your move and your clean.",
		localNotes: [
			{
				title: "September student moves",
				text: "Late August and September are busy in Halifax as students move in and out. Book early if your move falls then.",
			},
			{
				title: "Older homes, tight stairs",
				text: "Many Halifax homes have narrow staircases and doorways. Our crews plan for them and protect walls and furniture.",
			},
			{
				title: "Halifax Regional Municipality",
				text: "We serve Halifax, Dartmouth, Bedford, Sackville, Clayton Park and Cole Harbour.",
			},
		],
		faqs: [
			{
				q: "Do you move students in Halifax?",
				a: "Yes. We move apartments of every size. Late August and September are busy, so book early.",
			},
			{
				q: "Do you serve Dartmouth and Bedford?",
				a: "Yes. We cover Halifax, Dartmouth, Bedford, Sackville and surrounding areas.",
			},
			{
				q: "Can you clean my rental after I move out?",
				a: "Yes. Our move-out cleaning gets your rental ready for inspection, and you can book it with your move.",
			},
		],
	},
	{
		slug: "victoria",
		city: "Victoria",
		province: "British Columbia",
		provinceCode: "BC",
		areas: [
			"Downtown Victoria",
			"James Bay",
			"Fairfield",
			"Saanich",
			"Oak Bay",
			"Esquimalt",
			"Langford",
			"Colwood",
			"Sidney",
		],
		intro:
			"MOVEZY offers moving and cleaning in Victoria and Greater Victoria with its own trained crews. Condos downtown, heritage homes in Fairfield and family homes in Langford: we handle the move, the clean, or both.",
		localNotes: [
			{
				title: "Moving to or from the Island",
				text: "Moving between Vancouver Island and the mainland involves a ferry crossing. We plan the timing so your belongings arrive when you do.",
			},
			{
				title: "Heritage homes",
				text: "Victoria's older homes need care: narrow stairs, original floors and tight doorways. Our crews protect them throughout.",
			},
			{
				title: "Greater Victoria",
				text: "We serve Victoria, Saanich, Oak Bay, Esquimalt, Langford, Colwood and Sidney.",
			},
		],
		faqs: [
			{
				q: "Do you move between Victoria and the mainland?",
				a: "Yes. We plan moves that include the ferry crossing between Vancouver Island and the mainland.",
			},
			{
				q: "Do you serve Langford and Saanich?",
				a: "Yes. We cover Greater Victoria including Saanich, Oak Bay, Esquimalt, Langford, Colwood and Sidney.",
			},
			{
				q: "Do you offer regular house cleaning in Victoria?",
				a: "Yes. We offer weekly, bi-weekly and one-time home cleaning, as well as move-in and move-out cleaning.",
			},
		],
	},
];

export const getLocation = (slug: string) =>
	locations.find((l) => l.slug === slug);
