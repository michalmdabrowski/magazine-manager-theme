import { getPageBySlug } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Event from '@/model/Event';
import EventBanner from '@/components/EventBanner';
import EventMenu from '@/components/EventMenu';
import { useContext } from 'react';
import AuthContext from '@/store/auth-context';
import CustomHead from '@/layout/CustomHead';
import { removeHTMLTags } from '@/utils/string-tools';

type Props = {
	page: any;
};

const EventPage = ({ page }: Props) => {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const pageResult = Event.fromApiResponse(page);
	const pageGrand = {
		page: {
			post_name: 'wydarzenia',
			post_title: 'wydarzenia',
		},
	};
	const pageParent = {
		page: {
			post_name: 'archiwalne-wydarzenia',
			post_title: 'Archiwalne wydarzenia',
		},
	};

	const canonical = page?.page?.post_name ? appUrl + '/wydarzenia/archiwalne-wydarzenia/' + page?.page?.post_name : '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: page?.page?.post_excerpt ? page?.page?.post_excerpt : '',
		image: pageResult?.image ? pageResult?.image : '',
		slug: page?.page?.post_name ? '/wydarzenia/archiwalne-wydarzenia/' + page?.page?.post_name : '',
		jsonLd: pageResult?.jsonLd ? pageResult?.jsonLd : '',
		meta: pageResult?.meta ? pageResult?.meta : '',
	};

	return (
		<>
			<CustomHead
				pageTitle={pageResult?.title}
				metaTags={metaTags}
				canonical={canonical}
				description={page?.page?.post_excerpt ? removeHTMLTags(page?.page?.post_excerpt) : ''}
			/>
			<main>
				<EventBanner
					event={pageResult}
					page={page}
					pageParent={pageParent}
					pageGrand={pageGrand}
					isArchival={true}
				/>
				<EventMenu
					blocks={pageResult.blocks}
					fontOptions={{ size: pageResult.upperMenuFontSize, weight: pageResult.upperMenuFontWeight }}
					bgColor={pageResult?.upperMenuBgColor}
				/>
				{pageResult?.blocks && getBlocks(pageResult.blocks)}
			</main>
		</>
	);
};

export default EventPage;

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
