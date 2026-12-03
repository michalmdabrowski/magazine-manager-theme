import { getPageBySlug } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Event from '@/model/Event';
import EventBanner from '@/components/EventBanner';
import EventMenu from '@/components/EventMenu';
import { Box } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import EventBottomMenu from '@/components/EventBottomMenu';
import CustomHead from '@/layout/CustomHead';
import { removeHTMLTags } from '@/utils/string-tools';

type Props = {
	page: any;
};

const EventPage = ({ page }: Props) => {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const pageResult = Event.fromApiResponse(page);
	const pageGrand = {
		page: { post_name: 'wydarzenia', post_title: 'Wydarzenia' },
	};
	const pageParent = {
		page: {
			post_name: 'nadchodzace-wydarzenia',
			post_title: 'Nadchodzące wydarzenia',
		},
	};

	const canonical = page?.page?.post_name ? appUrl + '/wydarzenia/nadchodzace-wydarzenia/' + page?.page?.post_name : '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: page?.page?.post_excerpt ? page?.page?.post_excerpt : '',
		image: pageResult?.image ? pageResult?.image : '',
		slug: page?.page?.post_name ? '/wydarzenia/nadchodzace-wydarzenia/' + page?.page?.post_name : '',
		jsonLd: pageResult?.jsonLd ? pageResult?.jsonLd : '',
		meta: pageResult?.meta ? pageResult?.meta : '',
	};

	const footerRef = useRef<HTMLDivElement>(null);
	const menuBottomRef = useRef<HTMLDivElement>(null);
	const [isFixed, setIsFixed] = useState(true);

	useEffect(() => {
		const handleScroll = () => {
			if (footerRef.current) {
				const blockPosition = footerRef?.current.getBoundingClientRect();
				const menuBottomPosition = menuBottomRef.current
					? blockPosition.bottom + menuBottomRef.current?.getBoundingClientRect().height
					: blockPosition.bottom + 100;
				{
					blockPosition.top >= 0 &&
					blockPosition.left >= 0 &&
					menuBottomPosition <= (window.innerHeight || document.documentElement.clientHeight) &&
					blockPosition.right <= (window.innerWidth || document.documentElement.clientWidth)
						? setIsFixed(false)
						: setIsFixed(true);
				}
			}
		};
		window.addEventListener('scroll', handleScroll);
		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	return (
		<>
			<CustomHead
				pageTitle={pageResult?.title}
				metaTags={metaTags}
				canonical={canonical}
				description={page?.page?.post_excerpt ? removeHTMLTags(page?.page?.post_excerpt) : ''}
			/>
			<main>
				<Box position={'relative'}>
					<EventBanner
						event={pageResult}
						page={page}
						pageParent={pageParent}
						pageGrand={pageGrand}
						isArchival={false}
					/>
					<EventMenu
						blocks={pageResult.blocks}
						fontOptions={{ size: pageResult.upperMenuFontSize, weight: pageResult.upperMenuFontWeight }}
						bgColor={pageResult?.upperMenuBgColor}
					/>
					{pageResult?.blocks && getBlocks(pageResult.blocks)}
					<Box ref={footerRef} />
					<EventBottomMenu
						price={pageResult.detailedInfo.price}
						blocks={pageResult.blocks}
						isFixed={isFixed}
						eventDate={pageResult.detailedInfo.date}
						eventTime={pageResult.detailedInfo.time}
						ref={menuBottomRef}
						buttonOptions={
							pageResult.blocks.find((el) => el.component === 'buy_ticket_form')?.content.bottom_menu_button
						}
					/>
				</Box>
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
