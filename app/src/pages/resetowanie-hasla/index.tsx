import { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Box, Button, Grid, InputLabel, TextField, Typography } from '@mui/material';
import Head from 'next/head';
import theme from '@/styles/theme';
import ButtonLine from '@/ui/icons/ButtonLine';
import SnackbarContext from '@/store/snackbar-context';
import { sendNewPassword } from '@/web/auth-api';
import { loginPage } from '@/store/fixed-routing';
import CustomHead from '@/layout/CustomHead';

export default function ResetPassword() {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const router = useRouter();
	const { key, login } = router.query;
	const { setMsg } = useContext(SnackbarContext);
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [success, setSuccess] = useState(false);

	const canonical = appUrl + '/resetowanie-hasla';

	const metaTags = {
		title: 'Resetowanie hasła',
		description: 'Resetowanie hasła',
		image: '',
		slug: '/resetowanie-hasla',
	};

	const actionReset = async (event: any) => {
		event.preventDefault();
		if (!key) {
			setMsg({ msg: 'Link resetujący hasło jest nie poprawny.', severity: 'error' });
			setSuccess(false);
			return;
		}
		if (password.length === 0) {
			setMsg({ msg: 'Wprowadź nowe hasło', severity: 'warning' });
			return;
		}
		if (password.length <= 5) {
			setMsg({ msg: 'Twoje hasło jest za krótkie', severity: 'warning' });
			return;
		}
		if (!/\d/.test(password)) {
			setMsg({ msg: 'Twoje hasło powinno posiadać przynajmniej jedną cyfrę', severity: 'warning' });
			return;
		}
		if (!/(?=.*[!@#$%^&*?])/.test(password)) {
			setMsg({ msg: 'Twoje hasło powinno posiadać przynajmniej jeden znak', severity: 'warning' });
			return;
		}
		if (password !== confirmPassword) {
			setMsg({ msg: 'Hasła nie są identyczne.', severity: 'warning' });
			return;
		}
		sendNewPassword(key, login, password, (error) => console.log(error))
			.then((res) => {
				if (res.success) {
					setMsg({ msg: 'Twoje hasło zostało zresetowane pomyślnie.', severity: 'success' });
					setPassword('');
					setConfirmPassword('');
					setSuccess(true);
				} else {
					setMsg({ msg: 'Link resetujący hasło przestał być aktywny.', severity: 'error' });
					setSuccess(false);
				}
			})
			.catch((error) => {
				setMsg({ msg: 'Wystąpił błąd przy restowaniu hasła. Spróbuj ponownie później.', severity: 'error' });
				setSuccess(false);
			});
	};

	useEffect(() => {
		const token = router.query.token;

		if (router.isReady) {
			if (!key) {
				router.push('/');
			}
		}
		if (success) {
			router.push(loginPage);
		}
	}, [success, router.isReady]);

	return (
		<>
			<CustomHead
				pageTitle={'Resetowanie hasła'}
				canonical={canonical}
				description={'Resetowanie hasła'}
				metaTags={metaTags}
			/>
			<main>
				<Grid
					container
					justifyContent={'center'}
				>
					<Grid
						container
						item
						xs={12}
						sm={8}
						md={6}
						lg={5}
						xl={4}
						flexDirection={'column'}
						gap={'40px'}
						sx={{ p: '80px 0', height: 'auto', [theme.breakpoints.down('md')]: { p: '80px 26px' } }}
					>
						<Typography variant={'h1'}>Resetowanie hasła</Typography>
						<Grid
							container
							item
							flexDirection={'column'}
							gap={'40px'}
						>
							<Box
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'4px'}
								width={'100%'}
							>
								<InputLabel
									htmlFor='password'
									sx={{ fontSize: '14px', fontWeight: '500', color: `${theme.palette.primary.main}` }}
								>
									Nowe hasło
								</InputLabel>
								<TextField
									id='password'
									type='password'
									size='small'
									required
									sx={{ outline: '1px solid' }}
									fullWidth
									value={password}
									onChange={(e) => setPassword(e.target.value)}
								/>
							</Box>
							<Box
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'4px'}
								width={'100%'}
							>
								<InputLabel
									htmlFor='passwordConfirm'
									sx={{ fontSize: '14px', fontWeight: '500', color: `${theme.palette.primary.main}` }}
								>
									Potwierdź nowe hasło
								</InputLabel>
								<TextField
									id='passwordConfirm'
									type='password'
									size='small'
									required
									sx={{ outline: '1px solid' }}
									fullWidth
									value={confirmPassword}
									onChange={(e) => setConfirmPassword(e.target.value)}
								/>
							</Box>
							<Grid
								container
								item
								justifyContent={'center'}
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
									onClick={actionReset}
								>
									<ButtonLine />
									Resetuj hasło
								</Button>
							</Grid>
						</Grid>
					</Grid>
				</Grid>
			</main>
		</>
	);
}
