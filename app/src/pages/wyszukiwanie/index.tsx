import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { getSearchTerm } from '@/web/content-api';
import { useTheme, CircularProgress, Typography, Box, Divider, Link } from '@mui/material';
import { getEventLink, getRelativeLink } from '@/utils/string-tools';
import CustomHead from '@/layout/CustomHead';

const Search = () => {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const { typography, palette } = useTheme();
	const router: any = useRouter();
	const { s } = router.query;
	const [isLoading, setIsLoading] = useState(false);
	const [term, setTerm] = useState<string>('');
	const [allSearch, setAllSearch] = useState<any[]>([]);

	const canonical = appUrl + '/wyszukiwanie';

	const metaTags = {
		title: 'Wyniki wyszukiwania',
		description: 'Wyniki wyszukiwania',
		image: '',
		slug: '/wyszukiwanie',
	};

	useEffect(() => {
		if (router.isReady) {
			setIsLoading(true);
			getSearchTerm(s, setAllSearch, setIsLoading);
			setTerm(s);
		} else {
			setIsLoading(true);
		}
	}, [router.isReady, s]);

	const getLink = (post: any) => {
		if (post[0].post_type === 'events') {
			return getEventLink(post[0].post_name, post[0].acf?.is_archival);
		} else {
			return getRelativeLink(post[1]);
		}
	};

	return (
		<>
			<CustomHead
				pageTitle={'Wyniki wyszukiwania'}
				canonical={canonical}
				description={'Wyniki wyszukiwania'}
				metaTags={metaTags}
			/>
			<Box
				px={15}
				py={8}
				sx={{
					padding: { xs: '64px 25px', sm: '64px 35px', lg: '64px 120px' },
				}}
			>
				<Typography
					sx={{
						textAlign: typography.h2.textAlign,
						fontSize: { xs: '20px', sm: '28px' },
						fontWeight: typography.fontWeightBold,
						fontFamily: typography.h2.fontFamily,
						paddingBottom: '40px',
					}}
				>
					Wyniki wyszukiwania dla:{' '}
					<Box
						component='span'
						sx={{ color: palette.orange.main }}
					>
						{term}
					</Box>
				</Typography>
				{isLoading ? (
					<Box
						textAlign='center'
						sx={{ padding: { xs: '40% 0', md: '50% 0', lg: '15% 0' } }}
					>
						<CircularProgress sx={{ color: palette.orange.main }} />
					</Box>
				) : allSearch.length !== 0 ? (
					allSearch.map((post, index: number) =>
						post[0] ? (
							<Box
								key={index}
								sx={{
									maxWidth: { sm: '100%', md: '80%' },
									paddingBottom: '40px',
								}}
							>
								<Link
									href={getLink(post)}
									underline='none'
								>
									<Typography
										sx={{
											textAlign: typography.h2.textAlign,
											fontSize: typography.subtitle1.fontSize,
											fontWeight: typography.fontWeightBold,
											fontFamily: typography.subtitle1.fontFamily,
											paddingBottom: '6px',
										}}
									>
										{post[0].post_title}
									</Typography>
								</Link>
								<Divider />
								<Typography
									pt={1}
									sx={{
										textAlign: typography.h2.textAlign,
										fontSize: typography.subtitle2.fontSize,
										fontFamily: typography.subtitle1.fontFamily,
										color: palette.customColors.greyMedium,
									}}
								>
									Posted on{' '}
									<Box
										component='span'
										sx={{
											color: palette.orange.main,
										}}
									>
										{' '}
										{post[0].post_date.split(' ')[0].split('-').reverse().join('-')}
									</Box>
								</Typography>
								<Typography
									py={3}
									sx={{
										textAlign: typography.h2.textAlign,
										fontSize: typography.subtitle2.fontSize,
										fontFamily: typography.subtitle1.fontFamily,
									}}
								>
									{post[0].post_excerpt && post[0].post_excerpt + '[…]'}
								</Typography>
							</Box>
						) : (
							''
						),
					)
				) : (
					<Box sx={{ paddingBottom: { xs: '40%', sm: '50%', lg: '15%' } }}>
						<Typography
							sx={{
								textAlign: typography.h2.textAlign,
								fontSize: typography.subtitle1.fontSize,
								fontFamily: typography.subtitle1.fontFamily,
							}}
						>
							Przepraszamy, ale nic nie pasowało do wyszukiwanej frazy. Spróbuj ponownie z innymi słowami kluczowymi.
						</Typography>
					</Box>
				)}
			</Box>
		</>
	);
};

export default Search;
