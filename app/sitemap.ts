import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { allServices } from "@/lib/services";
import { serviceSeo } from "@/lib/service-seo";
import { locations } from "@/lib/locations";

// Served at /sitemap.xml. Submit this URL in Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	const page = (
		path: string,
		priority: number,
		changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
	) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority });

	return [
		page("/", 1, "weekly"),
		page("/get-a-quote", 0.9),
		page("/services", 0.9),
		...allServices
			.filter((s) => serviceSeo[s.id])
			.map((s) => page(`/services/${serviceSeo[s.id].slug}`, 0.8)),
		page("/locations", 0.8),
		...locations.map((l) => page(`/locations/${l.slug}`, 0.8)),
		page("/about", 0.5),
		page("/reviews", 0.6),
		page("/site-map", 0.3, "yearly"),
		page("/privacy-policy", 0.2, "yearly"),
		page("/terms-of-service", 0.2, "yearly"),
	];
}
