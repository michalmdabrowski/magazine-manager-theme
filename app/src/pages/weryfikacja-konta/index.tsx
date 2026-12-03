import { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Box, Button, Grid, styled, Typography } from '@mui/material';
import Head from 'next/head';
import theme from '@/styles/theme';
import ButtonLine from '@/ui/icons/ButtonLine';
import SnackbarContext from '@/store/snackbar-context';
import { checkRegisterValidToken } from '@/web/auth-api';
import NextLink from 'next/link';
import { loginPage } from '@/store/fixed-routing';
import CustomHead from '@/layout/CustomHead';

const Dots = styled(Box)(({ theme }) => ({
	position: 'relative',
	left: '-9999px',
	width: '6px',
	height: '6px',
	borderRadius: '5px',
	backgroundColor: theme.palette.secondary.main,
	color: theme.palette.secondary.main,
	boxShadow: '9999px 0 0 -5px',
	animation: 'dot-pulse 1.5s infinite linear',
	animationDelay: '0.25s',
	alignSelf: 'flex-end',
	marginBottom: '5px',

	'&::before, &::after': {
		content: '""',
		display: 'inline-block',
		position: 'absolute',
		top: '0',
		width: '6px',
		height: '6px',
		borderRadius: '5px',
		backgroundColor: theme.palette.secondary.main,
		color: theme.palette.secondary.main,
	},

	'&::before': {
		boxShadow: '9984px 0 0 -5px',
		animation: 'dot-pulse-before 1.5s infinite linear',
		animationDelay: '0s',
	},

	'&::after': {
		boxShadow: '10014px 0 0 -5px',
		animation: 'dot-pulse-after 1.5s infinite linear',
		animationDelay: '0.5s',
	},

	'@keyframes dot-pulse-before': {
		'0%': {
			boxShadow: '9984px 0 0 -5px',
		},
		'30%': {
			boxShadow: '9984px 0 0 2px',
		},
		'60%, 100%': {
			boxShadow: '9984px 0 0 -5px',
		},
	},

	'@keyframes dot-pulse': {
		'0%': {
			boxShadow: '10002px 0 0 -5px',
		},
		'30%': {
			boxShadow: '10002px 0 0 2px',
		},
		'60%, 100%': {
			boxShadow: '10002px 0 0 -5px',
		},
	},

	'@keyframes dot-pulse-after': {
		'0%': {
			boxShadow: '10014px 0 0 -5px',
		},
		'30%': {
			boxShadow: '10014px 0 0 2px',
		},
		'60%, 100%': {
			boxShadow: '10014px 0 0 -5px',
		},
	},
}));

export default function Verification() {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const router = useRouter();
	const { setMsg } = useContext(SnackbarContext);
	const [success, setSuccess] = useState(false);
	const [loading, setLoading] = useState(true);
	const [init, setInit] = useState(true);
	const [valid, setValid] = useState(true);

	const canonical = appUrl + '/weryfikacja-konta';

	const metaTags = {
		title: 'Weryfikacja konta',
		description: 'Weryfikacja konta',
		image: '',
		slug: '/weryfikacja-konta',
	};

	useEffect(() => {
		const token = router.query.token;

		if (router.isReady) {
			if (token) {
				if (token !== 'false') {
					checkRegisterValidToken(token, (error) => console.log(error))
						.then((res) => {
							if (res.success) {
								if (res.data) {
									if (res.data.subscription_failed) {
										setMsg({
											msg: 'Weryfikacja konta przebiegła pomyślnie! Zapisz się na newsletter ponownie.',
											severity: 'success',
										});
										setTimeout(() => {
											setMsg({ msg: '', severity: 'success' });
										}, 4000);
										setSuccess(true);
										setLoading(false);
										setInit(false);
										router.push('/');
									} else {
										setMsg({ msg: res.data.message, severity: 'success' });
										setTimeout(() => {
											setMsg({ msg: '', severity: 'success' });
										}, 3000);
										setSuccess(true);
										setLoading(false);
										setInit(false);
										router.push('/');
									}
								} else {
									setSuccess(true);
									setLoading(false);
									setInit(false);
									setMsg({ msg: 'Konto zostało potwierdzone.', severity: 'success' });
									setTimeout(() => {
										setMsg({ msg: '', severity: 'success' });
									}, 4000);
								}
							} else {
								setMsg({ msg: res.data.message, severity: 'error' });
								setSuccess(false);
								setLoading(true);
								setInit(false);
								setValid(false);
								setTimeout(() => {
									setMsg({ msg: '', severity: 'error' });
								}, 4000);
							}
						})
						.catch((error) => {
							setMsg({
								msg: 'Wystąpił błąd przy weryfikacji konta. Spróbuj ponownie później.',
								severity: 'error',
							});
							setLoading(false);
							setSuccess(false);
							setInit(false);
							setTimeout(() => {
								setMsg({ msg: '', severity: 'error' });
							}, 4000);
						});
				} else {
					setMsg({ msg: 'Link przestał być ważny. Zarejestruj się ponownie!', severity: 'error' });
					setTimeout(() => {
						setMsg({ msg: '', severity: 'error' });
					}, 4000);
					setSuccess(false);
					setValid(false);
				}
			} else {
				router.push('/');
			}
		}
	}, [router.isReady]);

	return (
		<>
			<CustomHead
				pageTitle={'Weryfikacja konta'}
				canonical={canonical}
				description={'Weryfikacja konta'}
				metaTags={metaTags}
			/>
			<main>
				<Grid
					container
					justifyContent={'center'}
					alignItems={'center'}
					textAlign={'center'}
					p={success ? '60px 0' : '152px 0'}
				>
					<Grid
						container
						justifyContent={'center'}
						alignItems={'center'}
						item
						xs={12}
						textAlign={'center'}
						flexDirection={'column'}
						gap={'40px'}
						sx={{ p: '80px 0', height: 'auto', [theme.breakpoints.down('md')]: { p: '80px 26px' } }}
					>
						{!loading && success && (
							<>
								<Typography
									variant={'h4'}
									sx={{ textAlign: 'center' }}
								>
									Weryfikacja konta
								</Typography>
								<Typography
									variant={'h2'}
									sx={{ textAlign: 'center' }}
								>
									Dziękujemy za rejestrację
								</Typography>
								<Typography sx={{ textAlign: 'center' }}>Weryfikacja konta przebiegła pomyślnie!</Typography>
							</>
						)}
						{init && valid && (
							<Grid
								container
								alignItems={'center'}
								justifyContent={'center'}
								gap={'30px'}
							>
								<Typography
									variant={'h4'}
									sx={{ textAlign: 'center' }}
								>
									Weryfikacja{' '}
								</Typography>
								<Dots />
							</Grid>
						)}
						{!valid && (
							<>
								<Typography
									variant={'h4'}
									sx={{ textAlign: 'center' }}
								>
									Weryfikacja konta
								</Typography>
								<Typography sx={{ textAlign: 'center' }}>Wystąpił błąd podczas rejestracji!</Typography>
								<Typography
									sx={{ textAlign: 'center' }}
									mt={-4}
								>
									Link przestał być ważny. Zarejestruj się ponownie.
								</Typography>
							</>
						)}
						{!loading && !success && (
							<>
								<Typography
									variant={'h4'}
									sx={{ textAlign: 'center' }}
								>
									Weryfikacja konta
								</Typography>
								<Typography sx={{ textAlign: 'center' }}>Wystąpił błąd podczas rejestracji!</Typography>
								<Typography
									sx={{ textAlign: 'center' }}
									mt={-4}
								>
									Spróbuj ponownie później.
								</Typography>
							</>
						)}
						<Grid
							container
							item
							flexDirection={'column'}
							gap={'40px'}
						>
							{success ? (
								<Grid
									container
									item
									justifyContent={'center'}
									gap={'40px'}
								>
									<Box
										component={NextLink}
										href={'/'}
										sx={{ textDecoration: 'none', color: 'inherit' }}
									>
										<Button
											variant='outlined'
											type='submit'
											sx={{
												display: 'flex',
												gap: '10px',
												px: '35px',
												border: 1,
												borderColor: 'primary',
												borderRadius: '100px',
												fontSize: '14px',
												textTransform: 'none',
												fontWeight: '500',
												fontFamily: `${theme.typography.body1.fontFamily}`,
												'&:hover': {
													borderColor: 'secondary.main',
													bgcolor: 'transparent',
												},
											}}
										>
											<ButtonLine />
											Przejdź do strony głównej
										</Button>
									</Box>
									<Box
										component={NextLink}
										href={loginPage}
										sx={{ textDecoration: 'none', color: 'inherit' }}
									>
										<Button
											variant='outlined'
											sx={{
												display: 'flex',
												gap: '10px',
												px: '35px',
												border: 1,
												borderColor: 'primary',
												borderRadius: '100px',
												fontSize: '14px',
												textTransform: 'none',
												fontWeight: '500',
												fontFamily: `${theme.typography.body1.fontFamily}`,
												'&:hover': {
													borderColor: 'secondary.main',
													bgcolor: 'transparent',
												},
											}}
										>
											Przejdź do strony logowania
										</Button>
									</Box>
								</Grid>
							) : (
								''
							)}
						</Grid>
					</Grid>
				</Grid>
			</main>
		</>
	);
}
