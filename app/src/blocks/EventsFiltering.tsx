import { useEffect, useState } from 'react';
import { Box, Button, Divider, Grid, TextField, Typography, useMediaQuery, useTheme } from '@mui/material';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import EventListSection from './EventsListSection/EventListSection';

type Props = {
	content: any;
};

const EventsFiltering = ({ content }: Props) => {
	const MAX_EVENTS_PER_PAGE = 6;
	const [categories, setCategories] = useState<string[]>([]);
	const [sortedEvents, setSortedEvents] = useState<any>();
	const [displayedEvents, setDisplayedEvents] = useState<any[]>();
	const { typography, palette } = useTheme();
	const [currentPage, setCurrentPage] = useState(0);
	const [currentCategory, setCurrentCategory]: any = useState();
	const [maximumPages, setMaximumPages] = useState(1);
	const [active, setActive] = useState(0);
	const [inputValue, setInputValue] = useState('');
	const matchesMinMobile = useMediaQuery('(max-width:340px)');
	const typeText = content?.type ? content?.type : 'h2';

	useEffect(() => {
		const categories: any[] = [
			...new Set(
				content.archive_events.map((event: any) => {
					return event.acf.events_category?.toLowerCase();
				}),
			),
		];
		setCategories(categories);
		let sortedEvents = {} as any;
		categories.forEach((c: string) => {
			sortedEvents[c] = content.archive_events.filter((e: any) => e.acf.events_category?.toLowerCase() === c);
		});
		setSortedEvents(sortedEvents);
	}, []);

	useEffect(() => {
		if (!content.archive_events) {
			return;
		}
		const startIndex = MAX_EVENTS_PER_PAGE * currentPage;
		const endIndex = MAX_EVENTS_PER_PAGE * currentPage + MAX_EVENTS_PER_PAGE;
		let displayedEvents = [];
		if (currentCategory) {
			displayedEvents = sortedEvents[currentCategory];
		} else {
			displayedEvents = content.archive_events;
		}
		const pagedEvents = displayedEvents.slice(startIndex, endIndex);
		setDisplayedEvents(pagedEvents);
		setMaximumPages(Math.ceil(displayedEvents.length / MAX_EVENTS_PER_PAGE));
	}, [currentCategory, currentPage]);

	if (currentPage >= maximumPages) {
		setCurrentPage(maximumPages - 1);
	}

	useEffect(() => {
		setCurrentPage(0);
		setInputValue('');
	}, [currentCategory]);

	return (
		<Box
			sx={{
				px: { xs: '6.5%', sm: '3.8%', md: '3%', lg: '8%', xl: '8%' },
			}}
		>
			<Typography
				component={typeText}
				pb={4}
				sx={{
					textAlign: typography.h2.textAlign,
					fontSize: { xs: '28px', md: typography.h2.fontSize },
					fontWeight: typography.h2.fontWeight,
					textTransform: typography.h2.textTransform,
					fontFamily: typography.h2.fontFamily,
				}}
			>
				{content.archive_eventss_title}
			</Typography>
			<Box
				display='flex'
				gap='16px'
				mb='32px'
				sx={{
					flexDirection: { xs: 'column', sm: 'row' },
					flexWrap: { xs: 'wrap', md: 'noWrap' },
					alignItems: { xs: '', sm: 'center' },
				}}
			>
				<Typography
					sx={{
						fontSize: typography.h5.fontSize,
						fontWeight: typography.h5.fontWeight,
						textTransform: typography.h6.textTransform,
						color: palette.primary.main,
						fontFamily: typography.h5.fontFamily,
						paddingRight: '16px',
					}}
				>
					Filtry:
				</Typography>
				{categories &&
					categories.map((category: string, index: number) => {
						index += 1;
						return (
							<Box
								key={index}
								px={3}
								py={1}
								onClick={(e) => {
									if (currentCategory === category) {
										setCurrentCategory(null);
										setActive(0);
									} else {
										setCurrentCategory(category);
										setActive(index);
									}
								}}
								sx={{
									border: 1,
									borderRadius: '20px',
									borderColor: active === index ? palette.orange.main : '',
									cursor: 'pointer',
									zIndex: 1,
								}}
							>
								<Typography
									sx={{
										fontSize: typography.h6.fontSize,
										fontWeight: typography.h6.fontWeight,
										textTransform: 'capitalize',
										color: palette.primary.main,
										fontFamily: typography.h6.fontFamily,
										textAlign: 'center',
										lineHeight: '20px',
									}}
								>
									{category}
								</Typography>
							</Box>
						);
					})}
			</Box>
			<Grid
				container
				columnSpacing={3}
				rowSpacing={6}
				pb={5}
				sx={{ wrap: { xs: 'wrap', md: 'nowrap' } }}
			>
				{displayedEvents &&
					displayedEvents.map((event: any, index: number) => {
						return (
							<EventListSection
								key={'event-' + event.ID}
								event={event}
							/>
						);
					})}
			</Grid>
			<Box
				display={'flex'}
				justifyContent={'flex-end'}
				width={'100%'}
				my={'40px'}
			>
				<Box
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
						sx={{ gap: matchesMinMobile ? '40px' : '111px' }}
					>
						<Box
							display={'flex'}
							alignItems={'flex-start'}
							gap={{ xs: 0, sm: '24px' }}
							sx={{
								'& *': {
									cursor: 'pointer',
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
									currentPage !== 0 ? setCurrentPage(currentPage - 1) : setCurrentPage(currentPage);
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
									currentPage + 1 !== maximumPages ? setCurrentPage(currentPage + 1) : setCurrentPage(currentPage);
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
	);
};

export default EventsFiltering;
