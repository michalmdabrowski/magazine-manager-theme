import { Box, Button, Grid, Typography, useTheme } from '@mui/material';
import React, { forwardRef, useEffect, useState } from 'react';
import ButtonLine from '@/ui/icons/ButtonLine';
import { scrollToId } from '@/utils/ui-tools';

type Props = {
	price: any;
	blocks: any;
	isFixed: boolean;
	eventDate: string;
	eventTime: any;
	buttonOptions?: any;
};

const EventBottomMenu = ({ price, blocks, isFixed, eventDate, eventTime, buttonOptions }: Props, ref: any) => {
	const { palette, breakpoints, typography } = useTheme();

	const [timerDays, setTimerDays] = useState<number>();
	const [timerHours, setTimerHours] = useState<number>();
	const [timerMinutes, setTimerMinutes] = useState<number>();
	const [hasEnded, setHasEnded] = useState(false);

	const date = eventDate;
	const startHour = eventTime.startHour;
	const untilHour = eventTime.untilHour;
	const splitDate = date ? date.split('.') : '';
	const splitHour = startHour ? startHour.split(':')[0] : '';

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
				setHasEnded(true);
				clearInterval(interval);
				setTimerDays(0);
				setTimerHours(0);
				setTimerMinutes(0);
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
		if (timerDays && timerDays <= 0 && timerHours && timerHours <= 0 && timerMinutes && timerMinutes <= 0) {
			setHasEnded(true);
		}
	}, []);

	return (
		(!!timerDays || !!timerHours || !!timerMinutes) && (
			<Grid
				ref={ref}
				container
				display={hasEnded ? 'none' : 'flex'}
				justifyContent={'center'}
				position={isFixed ? 'fixed' : 'static'}
				zIndex={'1'}
				bottom={'0'}
				sx={{
					bgcolor: `${palette.background.default}`,
					borderTop: `1px solid ${palette.secondary.main}`,
					borderBottom: `1px solid ${palette.secondary.main}`,
					// [breakpoints.down("lg")]: {
					//   display: "none",
					// },
				}}
			>
				<Grid
					item
					xs={12}
					lg={10}
					p={'24px 0px'}
					display={'flex'}
					flexDirection={'column'}
					alignItems={'center'}
					gap={'24px'}
					sx={{
						[breakpoints.down('lg')]: {
							p: '24px 26px',
						},
					}}
				>
					<Box
						display={'flex'}
						justifyContent={'center'}
						alignItems={'center'}
						gap={'48px'}
						width={'100%'}
						sx={{
							[breakpoints.down('sm')]: {
								gap: '16px',
							},
						}}
					>
						<Typography
							display={'flex'}
							gap={'24px'}
							sx={{
								fontSize: '30px',
								fontWeight: '700',
								textTransform: 'uppercase',
								color: palette.primary.main,
								[breakpoints.down('lg')]: {
									fontSize: '20px',
								},
							}}
						>
							{timerDays} dni {timerHours} h {timerMinutes} min
						</Typography>
						{buttonOptions?.button_title && (
							<Button
								sx={{
									display: 'flex',
									justifyContent: 'center',
									alignItems: 'center',
									gap: '8px',
									padding: '16px 24px',
									borderRadius: '40px',
									backgroundColor: buttonOptions?.background_color
										? buttonOptions?.background_color
										: palette.primary.main,
									color: buttonOptions?.font_color ? buttonOptions?.font_color : palette.primary.light,
									fontWeight: '500',
									fontSize: '16px',
									lineHeight: '20px',
									textTransform: 'none',
									textDecoration: 'none',
									fontFamily: typography.body1.fontFamily,
									'& *': {
										stroke: `${palette.primary.light}`,
									},
									'&:hover': {
										backgroundColor: `${palette.secondary.main}`,
										color: palette.primary.main,
									},
								}}
								onClick={() => scrollToId('tickets')}
							>
								<Box
									display={'flex'}
									alignItems={'center'}
									sx={{
										[breakpoints.down('sm')]: {
											display: 'none',
										},
									}}
								>
									<ButtonLine />
								</Box>
								{buttonOptions?.button_title ? buttonOptions?.button_title : ''}
							</Button>
						)}
						{/* <Divider
            orientation="vertical"
            sx={{
              color: palette.primary.main,
              bgcolor: palette.primary.main,
              [breakpoints.down("lg")]: {
                display: "none",
              },
            }}
          />
          {blocks
            ? blocks.map((block: any, index: number) => {
                if (!block.content.show_in_menu) return;
                return (
                  <Box
                    key={index}
                    display={block.content.title ? "block" : "none"}
                  >
                    <LinkScroll
                      to={`${block.component.toLowerCase()}`}
                      smooth={true}
                    >
                      {block.content.title ? (
                        <Button
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "8px",
                            padding: "16px 24px",
                            borderRadius: "40px",
                            backgroundColor: palette.primary.light,
                            color: palette.primary.main,
                            border: `1px solid ${palette.primary.main}`,
                            fontWeight: "500",
                            fontSize: "16px",
                            lineHeight: "20px",
                            textAlign: "center",
                            textTransform: "none",
                            textDecoration: "none",
                            fontFamily: typography.body1.fontFamily,
                            "& *": {
                              stroke: `${palette.primary.light}`,
                            },
                            "&:hover": {
                              backgroundColor: `${palette.secondary.main}`,
                              borderColor: "transparent",
                              color: palette.primary.light,
                            },
                          }}
                        >
                          {block?.content?.title?.replace("?", "")}
                        </Button>
                      ) : (
                        ""
                      )}
                    </LinkScroll>
                  </Box>
                );
              })
            : ""} */}
					</Box>
				</Grid>
			</Grid>
		)
	);
};

// @ts-ignore
export default forwardRef(EventBottomMenu);
