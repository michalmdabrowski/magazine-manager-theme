import { getPageBySlug } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Page from '@/model/Page';
import Breadcrumbs from '@/components/Header/Breadcrumbs';
import React from 'react';
import CustomHead from '@/layout/CustomHead';

type Props = {
	page: any;
	pageGrand: any;
};

export default function PageBySlug({ page, pageGrand }: Props) {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const pageResult = Page.fromApiResponse(page);

	const canonical =
		appUrl && pageGrand?.page?.post_name && pageResult?.slug
			? appUrl + '/' + pageGrand?.page?.post_name + '/' + pageResult?.slug
			: '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: pageResult?.description ? pageResult?.description : '',
		image: pageResult?.thumbnail ? pageResult?.thumbnail : '',
		slug:
			pageResult?.slug && pageGrand?.page?.post_name ? '/' + pageGrand?.page?.post_name + '/' + pageResult?.slug : '',
		jsonLd: pageResult?.jsonLd ? pageResult?.jsonLd : '',
		meta: pageResult?.meta ? pageResult?.meta : '',
	};

	return (
		<>
			<CustomHead
				pageTitle={pageResult?.title}
				canonical={canonical}
				description={pageResult?.description}
				metaTags={metaTags}
			/>
			<main>
				<Breadcrumbs
					page={false}
					pageParent={page}
					pageGrand={pageGrand}
				/>
				{pageResult?.blocks && getBlocks(pageResult.blocks)}
			</main>
		</>
	);
}

export async function getStaticProps(context: any) {
	const { params } = context;
	const page = await getPageBySlug(params.subSlug);
	if (!page?.page) {
		return {
			notFound: true,
		};
	}
	const pageGrand = await getPageBySlug(params.slug);

	return {
		props: {
			page,
			pageGrand,
		},
	};
}

export async function getStaticPaths() {
	return { paths: [], fallback: 'blocking' };
}
