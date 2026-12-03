import { getServerSideSitemapLegacy, ISitemapField } from 'next-sitemap';
import { GetServerSideProps } from 'next';
import * as process from 'process';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
	const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/v2/seo');
	const data = await response.json();

	let fields: ISitemapField[] = [];

	if (data) {
		fields = data.map((item: any) => {
			if (item !== 'o-czasopismie/prenumerata-easy' && item.type !== 'article') {
				return {
					loc: process.env.NEXT_APP_DOMAIN + `/${item.url}`,
					lastmod: new Date().toISOString(),
				};
			} else if (item.type === 'article') {
				return {
					loc: process.env.NEXT_APP_DOMAIN + `/${item.url}`,
					news: {
						title: item.news_title,
						publicationName: item.news_name,
						publicationLanguage: item.news_language,
						date: new Date(item.news_publication_date).toISOString(),
					},
				};
			} else {
				return {};
			}
		});
	} else {
		fields = [];
	}

	return getServerSideSitemapLegacy(ctx, fields);
};

export default function Sitemap() {}
