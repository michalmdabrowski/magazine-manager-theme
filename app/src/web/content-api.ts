export async function getFrontPage() {
	const pagesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/frontpage');
	return await pagesRes.json();
}

export async function getPageBySlug(slug: string) {
	const pagesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/page?slug=' + slug);
	return await pagesRes.json();
}

export async function getAllParentPages() {
	const pagesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/pages');
	return await pagesRes.json();
}

export async function getAllSubpages() {
	const pagesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/subpages');
	return await pagesRes.json();
}

export async function getAllThirdSubpages() {
	const pagesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/sub/subpages');
	return await pagesRes.json();
}

export async function getArticlesSlugs() {
	const articlesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/article');
	return await articlesRes.json();
}

export async function getArticlesPerPage(perPage: number, page: number) {
	const articlesRes = await fetch(
		process.env.NEXT_PUBLIC_API_URL + '/v2/articles?per_page=' + perPage + '&page=' + page,
	);
	return await articlesRes.json();
}

export async function getMagazinesSlugs() {
	const magazinesRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/magazines');
	return await magazinesRes.json();
}

export async function getEventsType(archival: any) {
	const eventsResType = await fetch(process.env.NEXT_PUBLIC_API_URL + `/v2/events/type${archival}`);
	return await eventsResType.json();
}

export async function getSettings() {
	const settingsRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/acf/v3/options/option?_embed');
	return await settingsRes.json();
}

export async function getArticleAdverts() {
	const adverts = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/adverts/article');
	return await adverts.json();
}

export async function getSearchTerm(value: string, setAllSearch: any, setIsLoading: (isLoading: boolean) => void) {
	const searchRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/wyszukiwanie?s=' + value);
	const data = await searchRes.json();
	return setAllSearch(data), setIsLoading(false);
}

export async function getUserMaterials() {
	const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/ex/user/materials');
	return await response.json();
}

export async function getPostById(id: string) {
	const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/ex/posts?postId=' + id);
	return await response.json();
}
