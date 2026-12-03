import { Box, Button, CardMedia, Grid, Typography, useTheme } from '@mui/material';
import ButtonLine from '@/ui/icons/ButtonLine';
import CheckIcon from '@mui/icons-material/Check';
import React, { useContext, useEffect, useState } from 'react';
import StoreContext from '@/store/store-context';

type Props = {
	tickets: any;
	scrollToForm: () => void;
	getActive: any;
	reset: any;
};
const ChooseTicket = ({ tickets, scrollToForm, getActive, reset }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	const [active, setActive] = useState(-1);
	const { setProduct, clearProduct } = useContext(StoreContext);

	const handleClick = (product: any, tax: any, index: number, eventId: number) => {
		if (active === index) {
			getActive(-1);
			setActive(-1);
			clearProduct();
		} else {
			getActive(index);
			setActive(index);
			scrollToForm();
			setProduct(product, tax, eventId);
		}
	};

	useEffect(() => {
		setActive(-1);
		clearProduct();
	}, [reset]);

	return (
		<Grid
			id={'tickets'}
			container
			justifyContent={'center'}
			p={{ xs: '64px 0 0 0', sm: '64px 0' }}
		>
			<Grid
				container
				item
				xs={12}
				lg={10}
				p={'0px 0px 40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 40px',
					},
				}}
			>
				<Grid
					item
					pb={'64px'}
				>
					<Typography
						fontSize={'36px !important'}
						fontWeight={'500'}
						lineHeight={'44px'}
						color={palette.primary.main}
						textAlign={'center'}
						textTransform={'uppercase'}
					>
						Rodzaje biletów
					</Typography>
				</Grid>
				<Grid
					item
					container
					justifyContent={'center'}
					gap={{ xs: '60px', lg: 0 }}
					sx={{
						'> *:not(:last-child)': {
							borderRight: {
								xs: 'none',
								lg: `1px solid ${palette.primary.main}`,
							},
						},
					}}
				>
					{tickets &&
						tickets.length > 0 &&
						tickets.map((el: any, index: number) => {
							return (
								<Grid
									key={index}
									p={{ xs: 0, sm: '48px 24px' }}
									gap={'16px'}
									sx={{
										position: 'relative',
										maxWidth: { xs: '100%', lg: '33%' },
										height: { xs: 'auto' },
									}}
									container
									item
									flexDirection={'column'}
									justifyContent={'start'}
									alignItems={'center'}
								>
									{el.ticket.image ? (
										<CardMedia
											sx={{
												paddingBottom: '16px',
												width: { xs: '100%', sm: '70%', lg: '100%' },
												maxHeight: { xs: '500px', md: '600px', lg: '500px' },
											}}
											image={el.ticket.image}
											title='Logistics Manager - zdjęcie produktu'
											component='img'
										/>
									) : null}
									{el.highlight_ticket && (
										<Box
											sx={{
												position: 'absolute',
												top: { xs: '-7%', sm: 0 },
												left: { xs: 0, lg: '40px' },
												p: '2px 8px',
												border: {
													xs: 'none',
													lg: `1px solid ${el.highlight_ticket_color && el.highlight_ticket_color}`,
												},
												color: el.highlight_ticket_color && el.highlight_ticket_color,
												textTransform: 'uppercase',
											}}
										>
											<Typography sx={{ fontWeight: 600 }}>{el.highlight_ticket}</Typography>
										</Box>
									)}
									<Typography sx={{ textTransform: 'uppercase', textAlign: 'center', fontWeight: 700 }}>
										{el.ticket.product.name}
									</Typography>
									{+el.ticket.product.price !== 0 && (
										<Typography
											sx={{ textTransform: 'uppercase', fontWeight: 500 }}
											pt={'6px'}
											color={el.ticket_price_color && el.ticket_price_color}
										>
											{el.ticket.product.price}zł + {+el.ticket.tax}%VAT
										</Typography>
									)}
									<Button
										type='submit'
										sx={{
											width: { xs: '100%', sm: '300px', lg: '80%', xl: '60%' },
											bgcolor: el.ticket_background_color
												? el.ticket_background_color
												: active === index
													? palette.secondary.main
													: palette.primary.main,
											color: el.ticket_font_color ? el.ticket_font_color : palette.primary.light,
											display: 'flex',
											justifyContent: 'center',
											alignItems: 'center',
											gap: '8px',
											padding: '16px 24px',
											borderRadius: '40px',
											border: 1,
											borderColor: 'primary',
											fontSize: '16px',
											fontWeight: '500',
											textAlign: 'center',
											textTransform: 'none',
											textDecoration: 'none',
											fontFamily: typography.body1.fontFamily,
											'& svg line': {
												stroke: `${palette.primary.light}`,
											},
											'&:hover': {
												borderColor: 'secondary.main',
												bgcolor: palette.secondary.main,
												color: palette.primary.main,
											},
											transition: 'all .15s ease-in-out',
										}}
										onClick={() => handleClick(el.ticket.product, el.ticket.tax, index, el.ticket.eventId)}
									>
										{active === index ? (
											<CheckIcon
												sx={{
													color: el.ticket_check_color ? el.ticket_check_color : palette.primary.light,
													stroke: el.ticket_check_color ? el.ticket_check_color : palette.primary.light,
												}}
											/>
										) : (
											<ButtonLine />
										)}
										{el.ticket_title ? el.ticket_title : ''}
									</Button>
									<Box
										component={'ul'}
										gap={'16px'}
										sx={{
											display: 'flex',
											flexDirection: 'column',
											listStyle: 'none',
											wordBreak: 'break-word',
										}}
										pl={0}
									>
										{el.description &&
											el.description.map((it: any, index: number) => {
												return (
													<Box
														key={index}
														component={'li'}
														sx={{ display: 'flex', wordWrap: 'break-word', textWrap: 'wrap' }}
													>
														<Box component={'span'}>
															<CheckIcon
																sx={{
																	marginTop: '2px',
																	color: el.checkmark_color && el.checkmark_color,
																}}
															/>
														</Box>
														<Typography
															pl={'10px'}
															sx={{ wordWrap: 'break-word', textWrap: 'wrap' }}
														>
															{it.text}
														</Typography>
													</Box>
												);
											})}
									</Box>
								</Grid>
							);
						})}
				</Grid>
			</Grid>
		</Grid>
	);
};

export default ChooseTicket;
