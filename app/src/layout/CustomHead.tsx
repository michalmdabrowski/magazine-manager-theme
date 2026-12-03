import Head from 'next/head';
import React from 'react';
import { removeHTMLTags, shortText } from '@/utils/string-tools';
import Script from 'next/script';

type Props = {
	pageTitle?: string;
	canonical?: string;
	description?: string;
	metaTags?: any;
};

const CustomHead = ({ pageTitle, canonical, description, metaTags }: Props) => {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const appName = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';

	const getFavicon = () => {
		switch (appName.toLowerCase()) {
			case 'transport manager':
				return '/transport-favicon.ico';
			case 'production manager':
				return '/production-favicon.ico';
			case 'smart business':
				return '/smart-favicon.ico';
			default:
				return '/favicon.ico';
		}
	};

	const getGTM = () => {
		switch (appName.toLowerCase()) {
			case 'transport manager':
				return (
					<>
						<script
							async
							src='https://www.googletagmanager.com/gtag/js?id=AW-16555749473'
						></script>
						<script
							dangerouslySetInnerHTML={{
								__html: `
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', 'AW-16555749473');
						`,
							}}
						/>
					</>
				);
			default:
				return null;
		}
	};

	return (
		<Head>
			<title>
				{pageTitle ? `${appName.toLowerCase() === 'smart business' ? '' : appName + ' -'} ${pageTitle}` : appName}
			</title>
			<meta charSet='UTF-8' />
			<meta
				name='google'
				content='notranslate'
				key='notranslate'
			/>
			{process.env.NEXT_PUBLIC_APP_ENV === 'prod' && getGTM()}
			{process.env.NEXT_PUBLIC_APP_ENV !== 'prod' && (
				<meta
					name='robots'
					content='noindex,nofollow'
				/>
			)}
			<meta
				name='viewport'
				content='initial-scale=1, width=device-width'
			/>
			<meta
				name='description'
				content={description ? description : appName}
			/>
			<meta
				httpEquiv='X-UA-Compatible'
				content='ie=edge'
			/>
			{metaTags && metaTags.title && (
				<meta
					property='og:title'
					content={shortText(metaTags.title, 55)}
				/>
			)}
			{metaTags && metaTags.image && (
				<meta
					property='og:image'
					content={metaTags.image}
				/>
			)}
			{metaTags && metaTags.description && (
				<meta
					property='og:description'
					content={removeHTMLTags(metaTags.description)}
				/>
			)}
			{metaTags && metaTags.slug && appUrl && (
				<meta
					property='og:url'
					content={appUrl + metaTags.slug}
				/>
			)}
			<meta
				property='og:type'
				content={metaTags.type ? metaTags.type : 'website'}
			/>
			<meta
				property='og:locale'
				content='pl_PL'
			/>
			{metaTags && metaTags.title && (
				<meta
					name='twitter:card'
					content={shortText(metaTags.title, 55)}
				/>
			)}
			{metaTags && metaTags.slug && appUrl && (
				<meta
					property='twitter:site'
					content={appUrl + metaTags.slug}
				/>
			)}
			{metaTags && metaTags.title && (
				<meta
					name='twitter:title'
					content={shortText(metaTags.title, 55)}
				/>
			)}
			{metaTags && metaTags.description && (
				<meta
					name='twitter:description'
					content={removeHTMLTags(metaTags.description)}
				/>
			)}
			{metaTags && metaTags.image && (
				<meta
					name='twitter:image'
					content={metaTags.image}
				/>
			)}
			{metaTags && metaTags.meta && metaTags.meta.name && metaTags.meta.content && (
				<meta
					name={metaTags.meta.name}
					content={metaTags.meta.content}
				/>
			)}
			{metaTags && metaTags.jsonLd && (
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: metaTags.jsonLd,
					}}
				/>
			)}
			{canonical && (
				<link
					rel='canonical'
					href={canonical}
				/>
			)}
			<link
				rel='icon'
				href={getFavicon()}
			/>
		</Head>
	);
};

export default CustomHead;
