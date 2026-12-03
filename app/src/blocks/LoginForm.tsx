import SnackbarContext from '@/store/snackbar-context';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import ButtonLine from '@/ui/icons/ButtonLine';
import { cleanUpHtml, getRelativeLink } from '@/utils/string-tools';
import {
	Box,
	Button,
	Checkbox,
	Divider,
	FormControlLabel,
	Grid,
	InputLabel,
	Link,
	TextField,
	Typography,
	useTheme,
} from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import isEmail from 'validator/lib/isEmail';
import AuthContext from '@/store/auth-context';
import { sendResetPassword } from '@/web/auth-api';
import { useRouter } from 'next/router';

type Props = {
	content: any;
};

const formErrors = {
	emailError: 'Wprowadź poprawny email',
	passwordError: 'Wprowadź hasło',
	rememberError: '',
};

const LoginForm = ({ content }: Props) => {
	const router = useRouter();
	const { login, isLoggedIn } = useContext(AuthContext);
	const { breakpoints, palette, typography } = useTheme();
	const clean = cleanUpHtml(content.paragraph);
	const [active, setActive] = useState(false);
	const [sent, setSent] = useState(false);
	const { setMsg } = useContext(SnackbarContext);
	const [formInfo, setFormInfo] = useState({
		email: '',
		password: '',
	});

	const [formValidation, setFormValidation] = useState(formErrors);

	useEffect(() => {
		if (isLoggedIn()) {
			router.push('/');
		}
	}, []);

	const emailHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				emailError: formErrors.emailError,
			});
		} else if (!isEmail(value)) {
			setFormValidation({
				...formValidation,
				emailError: 'Niepoprawny adres e-mail',
			});
		} else {
			setFormValidation({
				...formValidation,
				emailError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				email: value,
			};
		});
	};

	const passwordHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				passwordError: formErrors.passwordError,
			});
		} else if (!/\d/.test(value) && value.length <= 5) {
			setFormValidation({
				...formValidation,
				passwordError: 'Twoje hasło jest zbyt krótkie i powinno posiadać przynajmniej jedną cyfrę',
			});
		} else if (value.length <= 5) {
			setFormValidation({
				...formValidation,
				passwordError: 'Hasło jest zbyt krótkie',
			});
		} else if (!/\d/.test(value)) {
			setFormValidation({
				...formValidation,
				passwordError: 'Twoje hasło powinno posiadać przynajmniej jedną cyfrę',
			});
		} else {
			setFormValidation({
				...formValidation,
				passwordError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				password: value,
			};
		});
	};

	const resetInputs = () => {
		setFormInfo((prevState) => {
			return {
				...prevState,
				email: '',
				password: '',
			};
		});
	};

	const actionSend = (event: { preventDefault: () => void }) => {
		setSent(true);
		event.preventDefault();
		if (active) {
			if (formValidation.emailError !== '') {
				setMsg({ msg: formValidation.emailError, severity: 'warning' });
				return;
			}
			sendResetPassword(formInfo.email, (error) => console.log(error))
				.then((res) => {
					if (res.success) {
						setMsg({ msg: 'Sprawdź swoją skrznkę pocztową', severity: 'info' });
					} else {
						setMsg({ msg: 'Nie ma użytkownika o podanym adresie email', severity: 'warning' });
					}
				})
				.catch((error) =>
					setMsg({ msg: 'Wystąpił błąd przy restowaniu hasła. Spróbuj ponownie później.', severity: 'error' }),
				);
		} else {
			if (formValidation.emailError !== '') {
				setMsg({ msg: formValidation.emailError, severity: 'warning' });
				return;
			}
			if (formValidation.passwordError !== '') {
				setMsg({ msg: formValidation.passwordError, severity: 'warning' });
				return;
			}
			if (!isLoggedIn()) {
				login(formInfo.email, formInfo.password);
			} else {
				setMsg({ msg: 'Jesteś już zalogowany/-a.', severity: 'success' });
				return;
			}
		}
	};

	return (
		<Grid
			container
			justifyContent={'center'}
			bgcolor={palette.secondary.light}
		>
			<Grid
				item
				xs={12}
				lg={10}
				display={'flex'}
				justifyContent={'space-between'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px',
					},
				}}
			>
				<Grid
					container
					justifyContent={{ xs: 'center', xl: 'flex-start' }}
					width={{ xs: '100%', xl: '70%' }}
				>
					<Box
						position={'relative'}
						display={'flex'}
						flexDirection={'column'}
						gap={'64px'}
						padding={'80px 48px'}
						m={'40px 0px'}
						width={'100%'}
						maxWidth={{ xs: '100%', xl: '470px' }}
						border={`1px solid ${palette.secondary.main}`}
						bgcolor={palette.primary.light}
						sx={{
							[breakpoints.down('lg')]: {
								m: '40px 0px',
							},
							[breakpoints.down('sm')]: {
								m: '40px 26px',
							},
						}}
					>
						<Button
							sx={{
								display: `${active ? 'flex' : 'none'}`,
								position: 'absolute',
								top: '20px',
								left: '26px',
								borderRadius: '0',
								width: '48px',
								height: '64px',
								'& * path': {
									fill: `${palette.primary.main}`,
								},
							}}
							onClick={() => {
								setActive(false);
							}}
						>
							<ArrowLeft />
						</Button>
						{content.form ? (
							<Box
								component='form'
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'24px'}
							>
								<Typography
									textAlign={active ? 'center' : 'left'}
									textTransform={'uppercase'}
									fontSize={'30px !important'}
									fontWeight={'600'}
									color={palette.primary.main}
								>
									{active ? 'odzyskaj hasło' : content.form.header}
								</Typography>
								<Box
									display={'flex'}
									flexDirection={'column'}
									alignItems={'flex-start'}
									gap={'16px'}
									width={'100%'}
								>
									<Box
										display={'flex'}
										flexDirection={'column'}
										alignItems={'flex-start'}
										gap={'4px'}
										width={'100%'}
									>
										<InputLabel
											htmlFor='email'
											sx={{
												fontSize: '14px',
												fontWeight: '500',
												color: `${palette.primary.main}`,
											}}
										>
											Adres e-mail
										</InputLabel>
										<TextField
											id='email'
											type='email'
											size='small'
											required
											sx={{
												outline: '1px solid',
											}}
											fullWidth
											value={formInfo.email}
											error={sent && formValidation.emailError !== ''}
											onChange={emailHandler}
										/>
									</Box>
									<Box
										display={active ? 'none' : 'flex'}
										flexDirection={'column'}
										alignItems={'flex-start'}
										gap={'4px'}
										width={'100%'}
									>
										<InputLabel
											htmlFor='password'
											sx={{
												fontSize: '14px',
												fontWeight: '500',
												color: `${palette.primary.main}`,
												textTransform: 'capitalize',
											}}
										>
											hasło
										</InputLabel>
										<TextField
											id='password'
											type='password'
											size='small'
											required={active ? false : true}
											sx={{
												outline: '1px solid',
											}}
											fullWidth
											value={formInfo.password}
											error={sent && formValidation.passwordError !== ''}
											onChange={passwordHandler}
										/>
									</Box>
								</Box>
								<Box
									display={active ? 'none' : 'flex'}
									justifyContent={'space-between'}
									alignItems={'center'}
									width={'100%'}
									sx={{
										'& span': {
											textAlign: 'center',
											fontSize: '14px',
											fontWeight: '600',
											color: `${palette.primary.main}`,
											textTransform: 'uppercase',
											userSelect: 'none',
											[breakpoints.down('sm')]: {
												fontSize: '12px !important',
												'& *': {
													fontSize: '20px',
												},
											},
										},
									}}
								>
									<Typography
										sx={{
											textAlign: 'center',
											fontSize: '14px',
											fontWeight: '600',
											color: `${palette.primary.main}`,
											textTransform: 'uppercase',
											userSelect: 'none',
											'&:hover': {
												cursor: 'pointer',
											},
											[breakpoints.down('sm')]: {
												fontSize: '12px !important',
											},
										}}
										onClick={() => {
											setActive(true);
										}}
									>
										odzyskaj hasło
									</Typography>
								</Box>

								<Button
									onClick={actionSend}
									type='submit'
									sx={{
										width: '100%',
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
										gap: '8px',
										padding: '16px 24px',
										borderRadius: '40px',
										backgroundColor: 'primary.main',
										color: 'primary.light',
										fontWeight: '500',
										fontSize: '16px',
										lineHeight: '20px',
										textTransform: 'none',
										textDecoration: 'none',
										fontFamily: `${typography.body1.fontFamily}`,
										'& *': {
											stroke: `${palette.primary.light}`,
										},
										'&:hover': {
											backgroundColor: `${palette.secondary.main}`,
										},
									}}
								>
									<ButtonLine />
									{active ? 'Wyślij' : 'Zaloguj się'}
								</Button>
							</Box>
						) : (
							''
						)}
						<Box
							display={'flex'}
							flexDirection={'column'}
							alignItems={'center'}
							justifyContent={'center'}
							gap={'16px'}
						>
							<Typography
								textTransform={'uppercase'}
								fontSize={'14px'}
								fontWeight='600'
								color={palette.primary.main}
							>
								nie masz jeszcze konta?
							</Typography>
							{content.form.register_link ? (
								<Link
									href={getRelativeLink(content.form.register_link.url)}
									target={content.form.register_link.target}
									sx={{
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
										fontFamily: `${typography.body1.fontFamily}`,
										'&:hover': {
											borderColor: 'secondary.main',
											bgcolor: 'transparent',
										},
									}}
								>
									<ButtonLine />
									{content.form.register_link.title}
								</Link>
							) : (
								''
							)}
						</Box>
					</Box>
				</Grid>
				<Grid
					container
					flexDirection={'column'}
					alignItems={'center'}
					justifyContent={'flex-end'}
					gap={'32px'}
					position={'relative'}
					sx={{
						[breakpoints.down('md')]: {
							display: 'none',
						},
					}}
				>
					<Grid
						container
						flexDirection={'column'}
						alignItems={'center'}
						justifyContent={'space-between'}
						gap={'80px'}
						height={'100%'}
					>
						{content.paragraph ? (
							<Box
								sx={{
									width: '75%',
									fontSize: '20px',
									fontWeight: '600',
									lineHeight: '24.4px',
									textTransform: 'uppercase',
									textAlign: 'center',
								}}
								mt={'116px'}
								dangerouslySetInnerHTML={{
									__html: clean,
								}}
							/>
						) : (
							''
						)}
						{content.image ? (
							<Box
								component={'img'}
								src={content.image ? content.image.url : ''}
								alt={content.image ? content.image.alt : ''}
								sx={{
									zIndex: '-1',
									objectFit: 'contain',
									width: { xs: '80%', xl: '100%' },
									maxHeight: { xs: '100%', md: '400px', xl: '440px' },
								}}
							/>
						) : (
							''
						)}
					</Grid>
				</Grid>
			</Grid>
		</Grid>
	);
};

export default LoginForm;
