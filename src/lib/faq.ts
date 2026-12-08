import { apiRoot } from "$lib/theme/content";

export type FAQ = { question: string; answer: string };

export async function loadFaqs(fetcher: typeof fetch): Promise<FAQ[]> {
	try {
		const res = await fetcher(`${apiRoot}/public/club/about-faq`);
		if (!res.ok) return [];
		const data = await res.json();
		return Array.isArray(data?.faqs) ? data.faqs : [];
	} catch (error) {
		console.error("Error fetching FAQ:", error);
		return [];
	}
}
