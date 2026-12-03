import { Calendar } from '@/ui/icons/Calendar';
import { Clock } from '@/ui/icons/Clock';
import { Coins } from '@/ui/icons/Coins';
import LocationIcon from '@/ui/icons/LocationIcon';
import MainButton from '@/ui/MainButton';
import { Box, Divider, Typography, useTheme } from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
	content: any;
};

const BannerEvents = ({ content }: Props) => {
	const { typography, palette } = useTheme();
	const router = useRouter();

	const [timerDays, setTimerDays] = useState<number>();
	const [timerHours, setTimerHours] = useState<number>();
	const [timerMinutes, setTimerMinutes] = useState<number>();

	const remote = content.event?.acf?.banner_remote;
	const town = content.event?.acf?.banner_place?.banner_town;
	const streetNumber = content.event?.acf?.banner_place?.banner_street_number;
	const street = content.event?.acf?.banner_place?.banner_street;
	const zipCode = content.event?.acf?.banner_place?.banner_zip_code;
	const time = content.event?.acf?.detailed_info?.date;
	const splitDate = time ? time.split('.') : '';
	const startHour = content.event?.acf?.detailed_info?.time?.start_hour;
	const untilHour = content.event?.acf?.detailed_info?.time?.until_hour;
	const splitHour = startHour ? startHour.split(':')[0] : '';
	const banner_font_color = content?.event?.acf?.banner_font_color
		? content?.event?.acf?.banner_font_color
		: palette.primary.main;
	const banner_font_color_time = content?.event?.acf?.banner_font_color_time
		? content.event.acf.banner_font_color_time
		: palette.orange.main;
	const divider_color = banner_font_color ? banner_font_color : 'rgba(0, 0, 0, 0.5)';
	const iconColor = banner_font_color !== 0 ? banner_font_color : 'black';
	const price =
		content?.event?.acf?.detailed_info?.price > 0 ? content.event.acf.detailed_info.price + 'ZŁ' : 'bezpłatna';
	const buttonBg = content?.event?.acf?.button?.background_color
		? content?.event?.acf?.button?.background_color
		: palette.primary.main;
	const buttonColor = content?.event?.acf?.button?.font_color
		? content.event.acf.button.font_color
		: palette.primary.light;

	const calculateCountDown = (countDownDate: number, clearInterval: () => void) => {
		const now = new Date().getTime();
		const distance = countDownDate - now;
		const days = Math.floor(distance / (24 * 60 * 60 * 1000));
		const hours = Math.floor((distance % (24 * 60 * 60 * 1000)) / (1000 * 60 * 60));
		const minutes = Math.floor((distance % (60 * 60 * 1000)) / (1000 * 60));

		if (distance < 0) {
			setTimerDays(0);
			setTimerHours(0);
			setTimerMinutes(0);
			clearInterval();
		} else {
			setTimerDays(days);
			setTimerHours(hours);
			setTimerMinutes(minutes);
		}
	};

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
		return interval;
	};

	useEffect(() => {
		let interval: any;
		if (!content.event) {
			return;
		}
		if (startHour && untilHour) {
			interval = startTimer();
		}
		return () => {
			interval && clearInterval(interval);
		};
	}, []);

	const handleClick = (e: React.MouseEvent<HTMLElement>) => {
		e.preventDefault();
		router.push(`/wydarzenia/nadchodzace-wydarzenia/${content.event.post_name}`);
	};

	const getAddress = () => {
		let address = '';
		if (town) {
			address += town;
		}
		if (street) {
			address += `, ${street}`;
		}
		if (streetNumber) {
			address += ` ${streetNumber}`;
		}
		if (zipCode) {
			address += `, ${zipCode}`;
		}
		return address;
	};

	return (
		<>
			{content.event && (
				<Box
					my={5}
					sx={{
						border: 1,
						borderColor: banner_font_color ? banner_font_color : palette.orange.main,
						mx: { xs: '15px', sm: '30px', lg: '128px' },
					}}
				>
					<Box
						m={3}
						sx={{
							margin: {
								xs: '15px',
								md: '24px',
							},
						}}
					>
						<Box
							textAlign='left'
							sx={{
								width: '100%',
								height: 'auto',
								boxShadow: 'inset 0 0 0 1000px rgba(229,242,239, 0.4)',
								backgroundImage: `linear-gradient(to right, rgba(245, 130, 50, 0.05) 0%,rgba(245, 130, 50, 0.05) 100%),url(${content.event.acf.img.url})`,
								backgroundSize: 'cover',
								backgroundPosition: 'center',
								px: { xs: '20px', sm: '50px', lg: '80px' },
								py: { xs: '20px', sm: '50px', lg: '64px' },
								cursor: 'pointer',
							}}
							onClick={handleClick}
						>
							<Box sx={{ display: 'inline-block' }}>
								<Typography
									component={'h1'}
									sx={{
										textAlign: typography.h2.textAlign,
										fontSize: { xs: '28px', sm: typography.h2.fontSize },
										fontWeight: 600,
										textTransform: typography.h2.textTransform,
										fontFamily: typography.h2.fontFamily,
										color: banner_font_color,
									}}
								>
									{content.event.acf.title}
								</Typography>
								<Divider sx={{ pt: '16px', borderColor: divider_color }} />
								<Typography
									pt={2}
									sx={{
										textAlign: typography.h4.textAlign,
										fontSize: typography.h4.fontSize,
										fontWeight: typography.h4.fontWeight,
										textTransform: typography.h4.textTransform,
										fontFamily: typography.h4.fontFamily,
										pb: { xs: '20px', sm: '60px', md: '48px' },
										color: banner_font_color,
									}}
								>
									Start za:{' '}
									<Box
										component='span'
										sx={{ color: banner_font_color_time, paddingLeft: '10px' }}
									>
										{timerDays} dni {timerHours} h {timerMinutes} min
									</Box>
								</Typography>
								<MainButton
									title={'Dowiedz się więcej'}
									color={buttonColor}
									borderColor={buttonBg}
									backgroundColor={buttonBg}
									bgColorHover={palette.orange.main}
									padding='16px 24px'
									onClick={handleClick}
								/>
							</Box>
							<Box
								display='flex'
								justifyContent='space-between'
								sx={{
									flexDirection: { xs: 'column', md: 'row' },
									gap: { xs: '10px', sm: '20px', md: '24px' },
									pt: { xs: '60px', sm: '80px', md: '128px' },
								}}
							>
								<Box
									display='flex'
									gap={1}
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
										{town != '' && !remote ? getAddress() : remote}
									</Typography>
								</Box>
								{content.event.acf.detailed_info?.date && (
									<>
										<Divider
											orientation='vertical'
											flexItem
											sx={{ borderColor: divider_color }}
										/>
										<Box
											display='flex'
											gap={1}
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
												{content.event.acf.detailed_info.date}
												{content.event.acf.detailed_info.date_end
													? ' - ' + content.event.acf.detailed_info.date_end
													: ''}
											</Typography>
										</Box>
									</>
								)}
								{startHour && untilHour && (
									<>
										<Divider
											orientation='vertical'
											flexItem
											sx={{ borderColor: divider_color }}
										/>

										<Box
											display='flex'
											gap={1}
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
												{`${startHour} - ${untilHour}`}
											</Typography>
										</Box>
									</>
								)}
								{content.event.acf.events_category !== 'Online' && (
									<>
										<Divider
											orientation='vertical'
											flexItem
											sx={{ borderColor: divider_color }}
										/>
										<Box
											display='flex'
											gap={1}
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
												{price}
											</Typography>
										</Box>
									</>
								)}
							</Box>
						</Box>
					</Box>
				</Box>
			)}
		</>
	);
};

export default BannerEvents;
