import { getPageBySlug } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Page from '@/model/Page';
import Breadcrumbs from '@/components/Header/Breadcrumbs';
import React from 'react';
import CustomHead from '@/layout/CustomHead';

type Props = {
	page: any;
};

export default function PageBySlug({ page }: Props) {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const pageResult = Page.fromApiResponse(page);

	const canonical = appUrl && pageResult?.slug ? appUrl + '/' + pageResult?.slug : '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: pageResult?.description ? pageResult?.description : '',
		image: pageResult?.thumbnail ? pageResult?.thumbnail : '',
		slug: pageResult?.slug ? '/' + pageResult?.slug : '',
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
				{page?.page?.post_name !== 'strona-logowania' && (
					<Breadcrumbs
						page={false}
						pageParent={false}
						pageGrand={page}
					/>
				)}
				{pageResult?.blocks && getBlocks(pageResult.blocks)}
			</main>
		</>
	);
}

export async function getStaticProps(context: any) {
	const { params } = context;
	const page = await getPageBySlug(params.slug);
	if (!page?.page) {
		return {
			notFound: true,
		};
	}

	return {
		props: {
			page,
		},
	};
}

export async function getStaticPaths() {
	return { paths: [], fallback: 'blocking' };
}
