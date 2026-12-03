import { getFrontPage } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Page from '@/model/Page';
import CustomHead from '@/layout/CustomHead';
import * as process from 'process';

type Props = {
	pages: any;
};

export default function Home({ pages }: Props) {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const appName = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';
	const page = Page.fromApiResponse(pages);

	const getHeadTitle = () => {
		switch (appName.toLowerCase()) {
			case 'logistic manager':
				return 'Strefa menedżerów logistyki';
			case 'smart business':
				return 'Rozwijaj swoje kompetencje menedżerskie';
			default:
				return '';
		}
	};

	const metaTags = {
		title: page?.title ? page?.title : '',
		description: page?.description ? page?.description : '',
		image: page?.thumbnail ? page?.thumbnail : '',
		slug: '/',
		jsonLd: page?.jsonLd ? page?.jsonLd : '',
		meta: page?.meta ? page?.meta : '',
	};

	return (
		<>
			<CustomHead
				pageTitle={getHeadTitle()}
				canonical={appUrl}
				description={page?.description}
				metaTags={metaTags}
			/>
			<main>{getBlocks(page?.blocks ? page?.blocks : [])}</main>
		</>
	);
}

export async function getStaticProps() {
	const pages = await getFrontPage();
	if (!pages?.page) {
		return {
			notFound: true,
		};
	}

	return {
		props: {
			pages,
		},
	};
}
