import { getArticleAdverts, getPageBySlug } from '@/web/content-api';
import getBlocks from '@/blocks/getBlocks';
import Breadcrumbs from '@/components/Header/Breadcrumbs';
import React, { useContext, useEffect, useState } from 'react';
import Article from '@/model/Article';
import ArticleHeader from '@/components/ArticleHeader';
import ArticleBlockedSubscription from '@/components/ArticleBlockedSubscription';
import ArticleBlockedLogin from '@/components/ArticleBlockedLogin';
import AuthContext from '@/store/auth-context';
import HorizontalAdvert from '@/blocks/HorizontalAdvert';
import { Grid } from '@mui/material';
import VerticalAdverts from '@/components/Adverts/VerticalAdverts';
import SuggestedArticles from '@/blocks/SuggestedArticles';
import ArticleAuthor from '@/components/ArticleAuthor';
import CustomHead from '@/layout/CustomHead';
import { removeHTMLTags } from '@/utils/string-tools';

type Props = {
	page: any;
	adverts: any;
};

const ArticlePage = ({ page, adverts }: Props) => {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const ctx = useContext(AuthContext);
	const pageResult = Article.fromApiResponse(page);
	const [blocks, setBlocks] = useState<any[]>();
	const pageGrand = { page: { post_name: 'artykuly', post_title: 'Artykuły' } };
	const pageResultPage = pageResult.articleAccess === 'all' ? getBlocks(pageResult.blocks) : [];

	const canonical = pageResult?.slug ? appUrl + '/artykuly/' + pageResult?.slug : '';

	const metaTags = {
		title: pageResult?.title ? pageResult?.title : '',
		description: pageResult?.articleShortDescription ? pageResult?.articleShortDescription : '',
		image: pageResult?.articleImg.url ? pageResult?.articleImg.url : '',
		slug: pageResult?.slug ? '/artykuly/' + pageResult?.slug : '',
		type: 'article',
		jsonLd: pageResult?.jsonLd ? pageResult?.jsonLd : '',
		meta: pageResult?.meta ? pageResult?.meta : '',
	};

	useEffect(() => {
		const showContentFlag =
			(!!ctx.token && pageResult.articleAccess === 'loggedin') ||
			(ctx.subscription?.validSubscription && pageResult.articleAccess === 'subscribers') ||
			pageResult.articleAccess === 'all';

		if (showContentFlag) {
			const blocks = getBlocks(pageResult.blocks);
			setBlocks(blocks);
		} else {
			const blocks = getBlocks(pageResult.blocks.filter((block: any) => block.content.content_access == 'Publiczny'));
			setBlocks(blocks);
		}
	}, [ctx.token, page]);

	return (
		<>
			<CustomHead
				pageTitle={pageResult?.title}
				canonical={canonical}
				description={pageResult?.articleShortDescription ? removeHTMLTags(pageResult?.articleShortDescription) : ''}
				metaTags={metaTags}
			/>
			<main>
				{adverts.data?.top_adverts && adverts.data?.top_adverts?.length > 0 && (
					<HorizontalAdvert
						content={{ adverts_list: adverts.data.top_adverts }}
						marginY={'40px'}
					/>
				)}
				<Breadcrumbs
					page={false}
					pageParent={page}
					pageGrand={pageGrand}
				/>
				<Grid
					item
					container
					flexDirection={{ xs: 'column', lg: 'row' }}
					alignItems={'start'}
					justifyContent={'space-between'}
					wrap={'nowrap'}
					sx={{
						width: { xs: '90%', sm: '94%', md: '95%', lg: '83%' },
						margin: '0 auto',
					}}
				>
					<Grid
						container
						item
						flexDirection={'column'}
						xs={12}
						lg={8}
					>
						<ArticleHeader article={pageResult} />
						{pageResultPage.length ? pageResultPage : blocks}
						{/*{renderedBlocks && renderedBlocks}*/}
						{!ctx.token && pageResult.articleAccess === 'loggedin' ? (
							<>
								<ArticleBlockedLogin content={pageResult.articleLogIn} />
							</>
						) : (
							''
						)}
						{!ctx.subscription?.validSubscription && pageResult.articleAccess === 'subscribers' ? (
							<>
								<ArticleBlockedSubscription content={pageResult.articleSubscription} />
							</>
						) : (
							''
						)}
					</Grid>
					{adverts.data?.side_adverts && adverts.data?.side_adverts?.length > 0 && (
						<VerticalAdverts content={adverts.data?.side_adverts} />
					)}
				</Grid>
				{pageResult.authors && <ArticleAuthor content={pageResult.authors} />}
				{adverts.data?.middle_adverts && adverts.data?.middle_adverts?.length > 0 && (
					<HorizontalAdvert
						content={{ adverts_list: adverts.data.middle_adverts }}
						marginY={'40px'}
					/>
				)}
				{pageResult.suggestedArticles && <SuggestedArticles content={pageResult.suggestedArticles} />}
				{adverts.data?.top_adverts && adverts.data?.top_adverts?.length > 0 && (
					<HorizontalAdvert
						content={{ adverts_list: adverts.data.bottom_adverts }}
						marginY={'40px'}
					/>
				)}
			</main>
		</>
	);
};

export default ArticlePage;

export async function getStaticProps(context: any) {
	const { params } = context;
	const page = await getPageBySlug(params.slug);
	if (!page?.page) {
		return {
			notFound: true,
		};
	}
	const adverts = await getArticleAdverts();

	return {
		props: {
			page,
			adverts: adverts,
		},
	};
}

export async function getStaticPaths() {
	return { paths: [], fallback: 'blocking' };
}
