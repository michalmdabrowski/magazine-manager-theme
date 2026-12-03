import { getPageBySlug } from '@/web/content-api';
import Breadcrumbs from '@/components/Header/Breadcrumbs';
import Magazine from '@/model/Magazine';
import MagazineViewDescription from '@/components/MagazineViewDescription';
import getBlocks from '@/blocks/getBlocks';
import CustomHead from '@/layout/CustomHead';
import React from 'react';
import { removeHTMLTags } from '@/utils/string-tools';

type Props = {
	page: any;
};

const MagazinePage = ({ page }: Props) => {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const pageResult = Magazine.fromApiResponse(page);
	const pageGrand = {
		page: { post_name: 'o-czasopismie', post_title: 'O czasopiśmie' },
	};
	const pageParent = {
		page: { post_name: 'wszystkie-wydania', post_title: 'Wszystkie Wydania' },
	};
	const desc = page.page.post_excerpt;

	const canonical = page?.page?.post_name ? appUrl + '/o-czasopismie/wszystkie-wydania/' + page?.page?.post_name : '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: desc ? desc : '',
		image: page?.magazine_img?.url ? page?.magazine_img?.url : '',
		slug: page?.page?.post_name ? '/o-czasopismie/wszystkie-wydania/' + page?.page?.post_name : '',
		jsonLd: pageResult?.jsonLd ? pageResult?.jsonLd : '',
		meta: pageResult?.meta ? pageResult?.meta : '',
	};

	return (
		<>
			<CustomHead
				pageTitle={pageResult.title}
				metaTags={metaTags}
				canonical={canonical}
				description={desc ? removeHTMLTags(desc) : ''}
			/>
			<main>
				<Breadcrumbs
					page={page}
					pageParent={pageParent}
					pageGrand={pageGrand}
				/>
				<MagazineViewDescription
					content={pageResult}
					desc={desc}
				/>
				{pageResult?.blocks && getBlocks(pageResult.blocks)}
			</main>
		</>
	);
};

export default MagazinePage;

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
