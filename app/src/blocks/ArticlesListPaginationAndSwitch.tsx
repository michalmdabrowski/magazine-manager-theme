import { useEffect, useState } from 'react';
import { Box, Button, Divider, Grid, TextField, Typography, useTheme } from '@mui/material';
import ArticleTile from '@/components/ArticleTile';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import { useRouter } from 'next/router';
import { getArticlesPerPage } from '@/web/content-api';
import { ARTICLES_CATEGORIES } from '@/styles/theme';

type Props = {
	content: any;
};

const ArticlesListPaginationAndSwitch = ({ content }: Props) => {
	const ALL_ARTICLES = 'WSZYSTKO';

	const totalPages = content.articles_all.total_pages;
	const perPage = content.articles_all.per_page;
	const allArticles = content.articles_all.posts;
	const buttonText = content?.button_text ? content?.button_text : 'Przeczytaj';
	const typeText = content?.type ? content?.type : 'h1';
	const MAX_ELEMENTS_PER_PAGE = 9;
	const ELEMENT_ID = 'articles-container';

	const router = useRouter();
	const { breakpoints, palette } = useTheme();
	const [currentPage, setCurrentPage] = useState(0);
	const [downloadPage, setDownloadPage] = useState(2);
	const [articles, setArticles] = useState<any[]>(allArticles);
	const [displayedArticles, setDisplayedArticles] = useState<any[]>();
	const [currentCategory, setCurrentCategory] = useState<string>('wszystko');
	const [maximumPages, setMaximumPages] = useState(1);
	const [inputValue, setInputValue] = useState('');

	const hashToCategory = (hash: string) => {
		// @ts-ignore
		const current = categories[hash];
		return current ? current : ALL_ARTICLES;
	};

	const scrollIntoView = () => {
		const hash = router.asPath.split('#')[1] as string;
		if (hash) {
			setCurrentCategory(hash);
			const element = document.querySelector(`#${ELEMENT_ID}`);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}
	};

	const filterByCategory = (articles: any[], category: string) => {
		if (category === ALL_ARTICLES) {
			return articles;
		} else {
			return articles.filter((a: any) => a.acf.article_category.includes(category));
		}
	};

	useEffect(() => {
		scrollIntoView();
	}, [router]);

	const addHashTagToUrl = (category: string) => {
		const currentURL = window.location.href;
		let newURL = currentURL.replace(/#(.*)$/, '');
		if (category && category !== 'ALL_ARTICLES') {
			newURL = newURL + '#' + category;
		}
		window.history.pushState(null, '', newURL);
	};

	useEffect(() => {
		if (currentCategory) {
			const selectedCategory = ARTICLES_CATEGORIES[currentCategory].label;
			addHashTagToUrl(currentCategory);
			const startIndex = MAX_ELEMENTS_PER_PAGE * currentPage;
			const endIndex = MAX_ELEMENTS_PER_PAGE * currentPage + MAX_ELEMENTS_PER_PAGE;
			let displayedEvents = filterByCategory(articles, selectedCategory);
			const pagedEvents = displayedEvents.slice(startIndex, endIndex);
			setDisplayedArticles(pagedEvents);
			setMaximumPages(Math.ceil(displayedEvents.length / MAX_ELEMENTS_PER_PAGE));
		}
	}, [currentCategory, currentPage, articles]);

	useEffect(() => {
		if (totalPages !== 1 && downloadPage <= totalPages && typeof window !== 'undefined') {
			getArticlesPerPage(perPage, downloadPage)
				.then((response) => {
					const newArticles = [...articles, ...response];
					setArticles(newArticles);
					setDownloadPage(downloadPage + 1);
				})
				.catch((error) => {
					console.log(error);
				});
		}
	}, [articles]);

	if (currentPage >= maximumPages) {
		setCurrentPage(maximumPages - 1);
	}

	useEffect(() => {
		setCurrentPage(0);
		setInputValue('');
	}, [currentCategory]);

	const handlePopstate = () => {
		window.location.reload();
	};

	useEffect(() => {
		window.addEventListener('popstate', handlePopstate);
	}, []);

	return (
		<Grid
			container
			justifyContent={'center'}
			id={ELEMENT_ID}
		>
			<Grid
				item
				xs={12}
				lg={10}
				flexDirection={'column'}
				display={'flex'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0 26px',
					},
					[breakpoints.down('md')]: {
						p: '0px 104px 0px',
					},
					[breakpoints.down('sm')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				<Box
					display={'flex'}
					alignItems={'flex-end'}
					justifyContent={'space-between'}
					sx={{
						[breakpoints.down('md')]: {
							flexDirection: 'column',
							alignItems: 'center',
						},
					}}
				>
					{content.title ? (
						<Typography
							component={typeText}
							variant='h1'
							color={palette.primary.main}
							mb={'40px'}
							mt={'20px'}
							sx={{
								[breakpoints.down('md')]: {
									mb: '10px',
								},
							}}
						>
							{content.title}
						</Typography>
					) : (
						''
					)}
					<Box
						display={'flex'}
						justifyContent={'flex-end'}
						width={'100%'}
						my={'40px'}
						sx={{
							[breakpoints.down('md')]: {
								justifyContent: 'center',
							},
						}}
					>
						<Box
							display={maximumPages === 1 ? 'none' : 'flex'}
							flexDirection={'column'}
							alignItems={'flex-start'}
							gap={'13px'}
						>
							<Box
								display={'flex'}
								justifyContent={'space-between'}
								alignItems={'center'}
								gap={'111px'}
								sx={{
									[breakpoints.down('sm')]: {
										gap: '50px',
									},
								}}
							>
								<Box
									display={'flex'}
									alignItems={'flex-start'}
									gap={'24px'}
									sx={{
										'& *': {
											cursor: 'pointer',
										},
										[breakpoints.down('sm')]: {
											gap: '5px',
										},
									}}
								>
									<Button
										sx={{
											borderRadius: '0',
											width: '48px',
											height: '64px',
											'& * path': {
												fill: `${palette.primary.main}`,
											},
										}}
										onClick={() => {
											currentPage !== 0 ? setCurrentPage(currentPage - 1) : setCurrentPage(maximumPages);
											setInputValue('');
										}}
									>
										<ArrowLeft />
									</Button>
									<Box
										width={'64px'}
										height={'64px'}
									>
										<TextField
											id='standard-number'
											type='number'
											inputProps={{
												maxLength: 3,
												inputMode: 'numeric',
												pattern: '[0-9]*',
												min: '0',
											}}
											variant='standard'
											placeholder={`${currentPage + 1}`}
											value={inputValue}
											sx={{
												height: '64px',
												width: '64px',
												'& input': {
													height: '64px',
													cursor: 'text',
													p: '0',
													textAlign: 'center',
													fontSize: '24px',
												},
												'& input::-webkit-outer-spin-button,input::-webkit-inner-spin-button': {
													appearance: 'none',
													m: '0',
													p: '0',
												},
											}}
											onInput={(e: any) => {
												let value: number = e.target.value;
												if (isNaN(value)) {
													setCurrentPage(0);
													setInputValue('');
												} else if (value > maximumPages) {
													value = maximumPages;
													setInputValue(`${value}`);
												} else if (value <= 1) {
													setCurrentPage(0);
													setInputValue('1');
													e.target.value = '';
												}

												if (value > 0) {
													setCurrentPage(value - 1);
												} else {
													setCurrentPage(0);
													setInputValue('');
												}
												setInputValue(`${value}`);
											}}
										/>
									</Box>
									<Button
										sx={{
											borderRadius: '0',
											width: '48px',
											height: '64px',
											'& * path': {
												fill: `${palette.primary.main}`,
											},
										}}
										onClick={() => {
											currentPage + 1 < maximumPages ? setCurrentPage(currentPage + 1) : setCurrentPage(0);
											setInputValue('');
										}}
									>
										<ArrowRight />
									</Button>
								</Box>
								<Box
									display={'flex'}
									alignItems={'center'}
									p={'0px'}
								>
									<Typography
										letterSpacing={'2px'}
										sx={{
											fontWeight: '500',
											fontSize: '20px !important',
											lineHeight: '24px',
											textTransform: 'uppercase',
											color: 'primary.main',
										}}
									>
										{(currentPage + 1).toString().padStart(2, '0')}
									</Typography>
									<Typography
										fontSize={'26px'}
										letterSpacing={'2px'}
										fontWeight={'200'}
										sx={{
											transform: 'translateY(1px)',
										}}
									>
										/
									</Typography>
									<Typography
										sx={{
											fontWeight: '500',
											fontSize: '14px !important',
											lineHeight: '17px',
											textTransform: 'uppercase',
											color: 'primary.main',
										}}
									>
										{maximumPages.toString().padStart(2, '0')}
									</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box mb={'40px'}>
					<Divider
						flexItem
						sx={{
							borderBottomWidth: 1,
							backgroundColor: 'primary.main',
						}}
					/>
					<Box
						display={'flex'}
						justifyContent={'space-between'}
						alignItems={'center'}
						gap={'8px'}
						p={'1px 16px'}
						my={'20px'}
						sx={{
							[breakpoints.down('md')]: {
								flexDirection: 'column',
								gap: '32px',
								'& *': {
									fontSize: '18px',
								},
							},
						}}
					>
						{ARTICLES_CATEGORIES
							? Object.entries(ARTICLES_CATEGORIES).map(([key, value]: any, index: number) => {
									const isActive = key == currentCategory;
									return (
										<Typography
											component={'h2'}
											key={index}
											textAlign={'center'}
											fontSize={'14px'}
											fontWeight={isActive ? '600' : '400'}
											lineHeight={'17px'}
											textTransform={'uppercase'}
											sx={{
												textDecorationLine: `${isActive ? 'underline' : 'none'}`,
												cursor: 'pointer',
												[breakpoints.down('lg')]: {
													fontSize: '12px',
												},
												[breakpoints.down('md')]: {
													fontSize: '16px',
												},
											}}
											onClick={(e) => {
												setCurrentCategory(key);
											}}
										>
											{value.label}
										</Typography>
									);
								})
							: ''}
					</Box>
					<Divider
						flexItem
						sx={{
							borderBottomWidth: 1,
							backgroundColor: 'primary.main',
						}}
					/>
				</Box>
				<Grid
					display={'flex'}
					flexWrap={'wrap'}
					justifyContent={'flex-start'}
					gap={'5%'}
					rowGap={'64px'}
					sx={{
						'& div': {
							flexBasis: '30%',
						},
						[breakpoints.down('md')]: {
							flexDirection: 'column',
							flexWrap: 'nowrap',
							gap: '32px',
						},
					}}
				>
					{displayedArticles &&
						displayedArticles.map((article: any, index: number) => (
							<ArticleTile
								key={'article-' + index}
								article={article}
								setCurrentCategory={setCurrentCategory}
								buttonText={buttonText}
							/>
						))}
				</Grid>
				<Box
					display={'flex'}
					justifyContent={'flex-end'}
					width={'100%'}
					my={'40px'}
				>
					<Box
						display={maximumPages === 1 ? 'none' : 'flex'}
						flexDirection={'column'}
						alignItems={'flex-start'}
						gap={'13px'}
					>
						<Divider
							flexItem
							sx={{
								borderBottomWidth: 1,
								backgroundColor: 'customColors.grey',
							}}
						/>
						<Box
							display={'flex'}
							justifyContent={'space-between'}
							alignItems={'center'}
							gap={'111px'}
							sx={{
								[breakpoints.down('sm')]: {
									gap: '50px',
								},
							}}
						>
							<Box
								display={'flex'}
								alignItems={'flex-start'}
								gap={'24px'}
								sx={{
									'& *': {
										cursor: 'pointer',
									},
									[breakpoints.down('sm')]: {
										gap: '5px',
									},
								}}
							>
								<Button
									sx={{
										borderRadius: '0',
										width: '48px',
										height: '64px',
										'& * path': {
											fill: `${palette.primary.main}`,
										},
									}}
									onClick={() => {
										currentPage !== 0 ? setCurrentPage(currentPage - 1) : setCurrentPage(maximumPages);
										setInputValue('');
									}}
								>
									<ArrowLeft />
								</Button>
								<Box
									width={'64px'}
									height={'64px'}
								>
									<TextField
										id='standard-number'
										type='number'
										inputProps={{
											maxLength: 3,
											inputMode: 'numeric',
											pattern: '[0-9]*',
											min: '0',
										}}
										variant='standard'
										placeholder={`${currentPage + 1}`}
										value={inputValue}
										sx={{
											height: '64px',
											width: '64px',
											'& input': {
												height: '64px',
												cursor: 'text',
												p: '0',
												textAlign: 'center',
												fontSize: '24px',
											},
											'& input::-webkit-outer-spin-button,input::-webkit-inner-spin-button': {
												appearance: 'none',
												m: '0',
												p: '0',
											},
										}}
										onInput={(e: any) => {
											let value: number = e.target.value;
											if (isNaN(value)) {
												setCurrentPage(0);
												setInputValue('');
											} else if (value > maximumPages) {
												value = maximumPages;
												setInputValue(`${value}`);
											} else if (value <= 1) {
												setCurrentPage(0);
												setInputValue('1');
												e.target.value = '';
											}

											if (value > 0) {
												setCurrentPage(value - 1);
											} else {
												setCurrentPage(0);
												setInputValue('');
											}
											setInputValue(`${value}`);
										}}
									/>
								</Box>
								<Button
									sx={{
										borderRadius: '0',
										width: '48px',
										height: '64px',
										'& * path': {
											fill: `${palette.primary.main}`,
										},
									}}
									onClick={() => {
										currentPage + 1 < maximumPages ? setCurrentPage(currentPage + 1) : setCurrentPage(0);
										setInputValue('');
									}}
								>
									<ArrowRight />
								</Button>
							</Box>
							<Box
								display={'flex'}
								alignItems={'center'}
								p={'0px'}
							>
								<Typography
									letterSpacing={'2px'}
									sx={{
										fontWeight: '500',
										fontSize: '20px !important',
										lineHeight: '24px',
										textTransform: 'uppercase',
										color: 'primary.main',
									}}
								>
									{(currentPage + 1).toString().padStart(2, '0')}
								</Typography>
								<Typography
									fontSize={'26px'}
									letterSpacing={'2px'}
									fontWeight={'200'}
									sx={{
										transform: 'translateY(1px)',
									}}
								>
									/
								</Typography>
								<Typography
									sx={{
										fontWeight: '500',
										fontSize: '14px !important',
										lineHeight: '17px',
										textTransform: 'uppercase',
										color: 'primary.main',
									}}
								>
									{maximumPages.toString().padStart(2, '0')}
								</Typography>
							</Box>
						</Box>
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
};

export default ArticlesListPaginationAndSwitch;
