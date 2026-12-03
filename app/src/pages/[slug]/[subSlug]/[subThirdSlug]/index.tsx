import Head from 'next/head';
import { getAllThirdSubpages, getPageBySlug } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Page from '@/model/Page';
import Breadcrumbs from '@/components/Header/Breadcrumbs';
import React from 'react';
import CustomHead from '@/layout/CustomHead';

type Props = {
	page: any;
	pageParent: any;
	pageGrand: any;
};

export default function PageBySlug({ page, pageParent, pageGrand }: Props) {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const pageResult = Page.fromApiResponse(page);

	const canonical =
		appUrl && pageGrand?.page?.post_name && pageParent?.page?.post_name && pageResult?.slug
			? appUrl + '/' + pageGrand?.page?.post_name + '/' + pageParent?.page?.post_name + '/' + pageResult?.slug
			: '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: pageResult?.description ? pageResult?.description : '',
		image: pageResult?.thumbnail ? pageResult?.thumbnail : '',
		slug:
			pageResult?.slug && pageGrand?.page?.post_name && pageParent?.page?.post_name
				? '/' + pageGrand?.page?.post_name + '/' + pageParent?.page?.post_name + '/' + pageResult?.slug
				: '',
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
					page={page}
					pageParent={pageParent}
					pageGrand={pageGrand}
				/>
				{pageResult?.blocks && getBlocks(pageResult.blocks)}
			</main>
		</>
	);
}

export async function getStaticProps(context: any) {
	const { params } = context;
	const page = await getPageBySlug(params.subThirdSlug);
	if (!page?.page) {
		return {
			notFound: true,
		};
	}
	const pageParent = await getPageBySlug(params.subSlug);
	const pageGrand = await getPageBySlug(params.slug);

	return {
		props: {
			page,
			pageParent,
			pageGrand,
		},
	};
}

export async function getStaticPaths() {
	const res = await getAllThirdSubpages();
	let paths: { params: { slug: any; subSlug: any; subThirdSlug: any } }[] = [];

	res.forEach((path: any) => {
		path.subpages.forEach((el: any) => {
			path.third_subpages.forEach((it: any) => {
				paths.push({
					params: {
						slug: path.page.post_name,
						subSlug: el.post_name,
						subThirdSlug: it.post_name,
					},
				});
			});
		});
	});

	return { paths, fallback: 'blocking' };
}
