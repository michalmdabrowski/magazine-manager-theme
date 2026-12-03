import { useEffect, useState } from 'react';
import { Box, Button, Divider, Grid, Link, Typography, useTheme } from '@mui/material';
import LocationIcon from '@/ui/icons/LocationIcon';
import { Calendar } from '@/ui/icons/Calendar';
import { Clock } from '@/ui/icons/Clock';
import { Coins } from '@/ui/icons/Coins';
import Breadcrumbs from './Header/Breadcrumbs';
import { getRelativeLink } from '@/utils/string-tools';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import ButtonLine from '@/ui/icons/ButtonLine';
import { scrollToId } from '@/utils/ui-tools';

type Props = {
	event: any;
	page: any;
	pageParent: any;
	pageGrand: any;
	isArchival: boolean;
};

const EventBanner = ({ event, page, pageParent, pageGrand, isArchival }: Props) => {
	const { palette, breakpoints, typography } = useTheme();

	const [timerDays, setTimerDays] = useState<number>();
	const [timerHours, setTimerHours] = useState<number>();
	const [timerMinutes, setTimerMinutes] = useState<number>();

	const button = event?.button;

	const {
		date,
		time: { startHour, untilHour },
	} = event.detailedInfo;
	const splitDate = date ? date.split('.') : '';
	const splitHour = startHour ? startHour.split(':')[0] : '';
	const online = page.acf.events_category !== 'Online';
	const images_resolutions = page.acf.images_resolution && page.acf.images_resolution;
	const resolution_below = images_resolutions?.resolution_below_600?.url
		? images_resolutions.resolution_below_600.url
		: event.image;
	const resolution_between = images_resolutions?.resolution_between?.url
		? images_resolutions.resolution_between.url
		: event.image;
	const resolution_above = images_resolutions?.resolution_above_1200?.url
		? images_resolutions.resolution_above_1200.url
		: event.image;
	const banner_font_color = page.acf.banner_font_color && page.acf.banner_font_color;
	const banner_font_color_time = page.acf.banner_font_color_time
		? page.acf.banner_font_color_time
		: palette.orange.main;
	const divider_color = banner_font_color ? banner_font_color : 'rgba(0, 0, 0, 0.5)';
	let iconColor = banner_font_color ? banner_font_color : 'black';

	const startTimer = () => {
		const countdownDate = new Date(
			`${splitDate[2]}-${splitDate[1]}-${splitDate[0]}T${splitHour.length > 1 ? splitHour : '0' + splitHour}:00:00.000`,
		).getTime();
		const interval = setInterval(() => {
			const now = new Date().getTime();
			const startCountdown = countdownDate - now;
			const days = Math.floor(startCountdown / (24 * 60 * 60 * 1000));
			const hours = Math.floor((startCountdown % (24 * 60 * 60 * 1000)) / (1000 * 60 * 60));
			const minutes = Math.floor((startCountdown % (60 * 60 * 1000)) / (1000 * 60));

			if (startCountdown < 0) {
				setTimerDays(0);
				setTimerHours(0);
				setTimerMinutes(0);
				clearInterval(interval);
			} else {
				setTimerDays(days);
				setTimerHours(hours);
				setTimerMinutes(minutes);
			}
		}, 1000);
	};

	useEffect(() => {
		if (date && startHour && untilHour) {
			startTimer();
		}
	}, []);

	const getAddress = () => {
		let address = '';
		const { bannerStreet, bannerStreetNumber, bannerTown, bannerZipCode } = event.bannerPlace;
		if (bannerTown) {
			address += bannerTown;
		}
		if (bannerStreet) {
			address += `, ${bannerStreet}`;
		}
		if (bannerStreetNumber) {
			address += ` ${bannerStreetNumber}`;
		}
		if (bannerZipCode) {
			address += `, ${bannerZipCode}`;
		}
		return address;
	};

	return (
		<Grid container>
			<Grid
				container
				item
				justifyContent={'center'}
				m={'0px 0px 40px'}
				sx={{
					height: '100%',
					position: 'relative',
					backgroundColor: event.blur ? event.blur : '',
					[breakpoints.down('lg')]: {
						m: '0px 0px 40px',
					},
				}}
			>
				<Box
					sx={{
						position: 'absolute',
						width: '100%',
						height: '100%',
						zIndex: '-1',
						opacity: `${event.opacity ? event.opacity : ''}%`,
						backgroundImage: images_resolutions
							? {
									xs: `url(${resolution_below})`,
									md: `url(${resolution_between})`,
									lg: `url(${resolution_above})`,
								}
							: `url(${event.image})`,
						backgroundSize: 'cover',
						backgroundPosition: 'center',
						backgroundRepeat: 'no-repeat',
					}}
				/>
				<Grid
					item
					xs={12}
					lg={10}
					display={'flex'}
					flexDirection={'column'}
					gap={'24px'}
					sx={{
						p: '40px 0px',
						[breakpoints.down('lg')]: {
							p: '40px 26px',
						},
					}}
				>
					<Box
						sx={{
							'& div': {
								margin: '0',
								padding: '0',
								justifyContent: 'left',
							},
						}}
					>
						<Breadcrumbs
							page={page}
							pageParent={pageParent}
							pageGrand={pageGrand}
							bannerColor={banner_font_color}
						/>
					</Box>
					<Grid
						container
						flexDirection={'column'}
					>
						<Button
							sx={{
								width: '48px',
								height: '64px',
								'& * path': {
									fill: banner_font_color,
								},
							}}
						>
							<Link
								href={getRelativeLink('/wydarzenia/nadchodzace-wydarzenia/')}
								display={'flex'}
								alignItems={'center'}
								height={'100%'}
							>
								<ArrowLeft color={iconColor} />
							</Link>
						</Button>
						<Box
							display={'flex'}
							flexDirection={'column'}
							alignItems={'flex-start'}
							p={'24px 0'}
							gap={'164px'}
							sx={{
								[breakpoints.down('md')]: {
									gap: '120px',
								},
								[breakpoints.down('sm')]: {
									gap: '82px',
								},
							}}
						>
							<Box
								display={'flex'}
								flexDirection={'column'}
								gap={'48px'}
							>
								<Box
									display={'flex'}
									flexDirection={'column'}
									p={'0'}
									gap={'16px'}
								>
									<Typography
										component={'h1'}
										sx={{
											textAlign: typography.h2.textAlign,
											fontSize: `${typography.h2.fontSize} !important`,
											fontWeight: 600,
											textTransform: typography.h2.textTransform,
											fontFamily: typography.h2.fontFamily,
											color: banner_font_color,
											[breakpoints.down('sm')]: {
												fontSize: '28px !important',
											},
										}}
									>
										{event.title}
									</Typography>
									<Divider
										sx={{
											borderColor: divider_color,
										}}
									/>
									{!isArchival ? (
										<Typography
											display={'flex'}
											gap={'24px'}
											sx={{
												textAlign: typography.h4.textAlign,
												fontSize: typography.h4.fontSize,
												fontWeight: typography.h4.fontWeight,
												textTransform: typography.h4.textTransform,
												fontFamily: typography.h4.fontFamily,
												color: banner_font_color,
											}}
										>
											Start za:{' '}
											<Box
												component='span'
												sx={{
													color: banner_font_color_time,
												}}
											>
												{timerDays} dni {timerHours} h {timerMinutes} min
											</Box>
										</Typography>
									) : (
										''
									)}
								</Box>
								{!isArchival && !button.disable_button && !button.is_external_link && (
									<Box display={'flex'}>
										<Button
											sx={{
												display: 'flex',
												justifyContent: 'center',
												alignItems: 'center',
												gap: '8px',
												padding: '16px 24px',
												borderRadius: '40px',
												backgroundColor: `${
													event.button?.background_color ? event.button?.background_color : palette.primary.main
												}`,
												color: `${event.button?.font_color ? event.button?.font_color : palette.primary.light}`,
												fontWeight: '500',
												fontSize: '16px',
												lineHeight: '20px',
												fontFamily: typography.body1.fontFamily,
												textTransform: 'none',
												textDecoration: 'none',
												'& *': {
													stroke: `${palette.primary.light}`,
												},
												'&:hover': {
													cursor: 'pointer',
													backgroundColor: palette.secondary.main,
													color: palette.primary.main,
												},
											}}
											onClick={() => scrollToId('tickets')}
										>
											<ButtonLine />
											{event.button?.button_text ? event.button?.button_text : 'Kup bilet'}
										</Button>
									</Box>
								)}
								{!isArchival && !button.disable_button && button.is_external_link && button.external_link.url && (
									<Box display={'flex'}>
										<Box
											component={Link}
											href={button.external_link.url}
											target={button.external_link?.target}
											sx={{
												display: 'flex',
												justifyContent: 'center',
												alignItems: 'center',
												gap: '8px',
												padding: '16px 24px',
												borderRadius: '40px',
												backgroundColor: `${
													event.button?.background_color ? event.button?.background_color : palette.primary.main
												}`,
												color: `${event.button?.font_color ? event.button?.font_color : palette.primary.light}`,
												fontWeight: '500',
												fontSize: '16px',
												lineHeight: '20px',
												fontFamily: typography.body1.fontFamily,
												textTransform: 'none',
												textDecoration: 'none',
												'& *': {
													stroke: `${palette.primary.light}`,
												},
												'&:hover': {
													cursor: 'pointer',
													backgroundColor: palette.secondary.main,
													color: palette.primary.main,
												},
											}}
										>
											<ButtonLine />
											{button.external_link?.title ? button.external_link?.title : 'Kup bilet'}
										</Box>
									</Box>
								)}
							</Box>
							<Box
								display={'flex'}
								justifyContent={!isArchival ? 'space-between' : 'flex-start'}
								alignItems={'center'}
								gap={'24px'}
								width={'100%'}
								sx={{
									flexDirection: 'row',
									[breakpoints.down('lg')]: {
										gap: '8px',
									},
									[breakpoints.down('sm')]: {
										flexDirection: 'column',
										alignItems: 'flex-start',
									},
								}}
							>
								<Box
									display='flex'
									gap={'8px'}
								>
									<LocationIcon color={iconColor} />
									<Typography
										sx={{
											fontSize: typography.h5.fontSize,
											fontWeight: typography.h5.fontWeight,
											textTransform: typography.h4.textTransform,
											fontFamily: typography.h5.fontFamily,
											color: banner_font_color,
										}}
									>
										{online && event.detailedInfo.bannerTown != '' ? getAddress() : page.acf.banner_remote}
									</Typography>
								</Box>
								{event?.detailedInfo && event?.detailedInfo?.date && (
									<>
										<Divider
											orientation='vertical'
											flexItem
											sx={{ borderColor: divider_color }}
										/>
										<Box
											display='flex'
											gap={'8px'}
										>
											<Calendar color={iconColor} />
											<Typography
												sx={{
													fontSize: typography.h5.fontSize,
													fontWeight: typography.h5.fontWeight,
													textTransform: typography.h4.textTransform,
													fontFamily: typography.h5.fontFamily,
													color: banner_font_color,
												}}
											>
												{event.detailedInfo.date}
												{event.detailedInfo.dateEnd ? ' - ' + event.detailedInfo.dateEnd : ''}
											</Typography>
										</Box>
									</>
								)}
								{!isArchival ? (
									<>
										<Divider
											orientation='vertical'
											flexItem
											sx={{ borderColor: divider_color }}
										/>
										<Box
											display='flex'
											gap={'8px'}
										>
											<Clock color={iconColor} />
											<Typography
												sx={{
													fontSize: typography.h5.fontSize,
													fontWeight: typography.h5.fontWeight,
													textTransform: typography.h4.textTransform,
													fontFamily: typography.h5.fontFamily,
													color: banner_font_color,
												}}
											>
												{`${startHour}-${untilHour}`}
											</Typography>
										</Box>
										{online && (
											<>
												<Divider
													orientation='vertical'
													flexItem
													sx={{ borderColor: divider_color }}
												/>
												<Box
													display='flex'
													gap={'8px'}
												>
													<Coins color={iconColor} />
													<Typography
														sx={{
															fontSize: typography.h5.fontSize,
															fontWeight: typography.h5.fontWeight,
															textTransform: typography.h4.textTransform,
															fontFamily: typography.h5.fontFamily,
															color: banner_font_color,
														}}
													>
														{`${event.detailedInfo.price === '0' ? 'Bezpłatne' : event.detailedInfo.price + 'ZŁ'}`}
													</Typography>
												</Box>
											</>
										)}
									</>
								) : (
									''
								)}
							</Box>
						</Box>
					</Grid>
				</Grid>
			</Grid>
		</Grid>
	);
};

export default EventBanner;
