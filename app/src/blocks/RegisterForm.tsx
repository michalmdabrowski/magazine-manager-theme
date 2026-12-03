import { useState, useContext } from 'react';
import ButtonLine from '@/ui/icons/ButtonLine';
import { cleanUpHtml, getRelativeLink } from '@/utils/string-tools';
import {
	Box,
	Button,
	Checkbox,
	FormControlLabel,
	Grid,
	InputLabel,
	Link,
	TextField,
	Typography,
	useTheme,
} from '@mui/material';
import validator from 'validator';
import SnackbarContext from '@/store/snackbar-context';
import { registerNewUser } from '@/web/auth-api';

type Props = {
	content: any;
};

const formErrors = {
	emailError: 'Wprowadź poprawny email',
	nameError: 'Wprowadź imię',
	lastnameError: 'Wprowadź nazwisko',
	passwordError: 'Wprowadź hasło',
	passwordConfirmError: 'Wprowadź ponownie hasło',
	acceptRegulationsError: 'Wymagana zgoda regulaminu strony i polityki prywatności',
	newsletterError: '',
};

const RegisterForm = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	const clean = cleanUpHtml(content.paragraph);
	const [sent, setSent] = useState(false);
	const { setMsg } = useContext(SnackbarContext);
	const [formInfo, setFormInfo] = useState({
		email: '',
		name: '',
		lastname: '',
		password: '',
		passwordConfirm: '',
		acceptRegulations: false,
		newsletter: false,
	});

	const [formValidation, setFormValidation] = useState(formErrors);

	const emailHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				emailError: formErrors.emailError,
			});
		} else if (!validator.isEmail(value)) {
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

	const nameHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				nameError: formErrors.nameError,
			});
		} else {
			setFormValidation({
				...formValidation,
				nameError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				name: value,
			};
		});
	};

	const lastnameHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				lastnameError: formErrors.lastnameError,
			});
		} else {
			setFormValidation({
				...formValidation,
				lastnameError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				lastname: value,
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
				passwordError: 'Twoje hasło powinno składać się z więcej niż 5 znaków i posiadać przynajmniej jedną cyfrę',
			});
		} else if (value.length <= 5) {
			setFormValidation({
				...formValidation,
				passwordError: 'Twoje hasło powinno składać się z więcej niż 5 znaków',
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

	const passwordConfirmHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				passwordConfirmError: formErrors.passwordConfirmError,
			});
		} else {
			setFormValidation({
				...formValidation,
				passwordConfirmError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				passwordConfirm: value,
			};
		});
	};

	const acceptRegulationsHandler = (e: { target: { checked: any } }) => {
		const value = e.target.checked;
		if (!value) {
			setFormValidation({
				...formValidation,
				acceptRegulationsError: formErrors.acceptRegulationsError,
			});
		} else {
			setFormValidation({
				...formValidation,
				acceptRegulationsError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				acceptRegulations: value,
			};
		});
	};

	const newsletterHandler = (e: { target: { checked: any } }) => {
		const value = e.target.checked;
		if (!value) {
			setFormValidation({
				...formValidation,
				newsletterError: formErrors.newsletterError,
			});
		} else {
			setFormValidation({
				...formValidation,
				newsletterError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				newsletter: value,
			};
		});
	};

	const validateForm = () => {
		let isValid = true;

		for (const error in formValidation) {
			// @ts-ignore
			const fieldValue = formValidation[error];
			if (fieldValue !== '') {
				isValid = false;
			}
		}
		for (const field in formInfo) {
			// @ts-ignore
			const fieldValue = formInfo[field];
			if (fieldValue === '') {
				isValid = false;
			}
		}
		return isValid;
	};

	const resetInputs = () => {
		setFormInfo((prevState) => {
			return {
				...prevState,
				email: '',
				name: '',
				lastname: '',
				password: '',
				passwordConfirm: '',
				acceptRegulations: false,
				newsletter: false,
			};
		});
	};

	const actionSend = (event: { preventDefault: () => void }) => {
		setSent(true);
		event.preventDefault();

		if (formInfo.password !== formInfo.passwordConfirm) {
			setFormValidation({
				...formValidation,
				passwordConfirmError: 'Wprowadzone hasła muszą być identyczne',
			});
			setMsg({
				msg: 'Wprowadzone hasła muszą być identyczne',
				severity: 'warning',
			});
			return;
		}
		if (formValidation.emailError !== '') {
			setMsg({ msg: formValidation.emailError, severity: 'warning' });
			return;
		}
		if (formValidation.nameError !== '') {
			setMsg({ msg: formValidation.nameError, severity: 'warning' });
			return;
		}
		if (formValidation.lastnameError !== '') {
			setMsg({ msg: formValidation.lastnameError, severity: 'warning' });
			return;
		}
		if (formValidation.passwordError !== '') {
			setMsg({ msg: formValidation.passwordError, severity: 'warning' });
			return;
		}
		if (formValidation.acceptRegulationsError !== '') {
			setMsg({
				msg: formValidation.acceptRegulationsError,
				severity: 'warning',
			});
			return;
		}
		if (formInfo) {
			registerNewUser(formInfo, (error) => error)
				.then((res: any) => {
					if (res.success) {
						setMsg({
							msg: 'Dziękujemy za rejestrację. Sprawdź maila!',
							severity: 'success',
						});
						resetInputs();
					} else {
						setMsg({
							msg: 'Użytkownik jest już zarejestrowany.',
							severity: 'success',
						});
					}
				})
				.catch((error: any) => {
					setMsg({
						msg: 'Nastąpił błąd przy rejestracji! Spróbuj ponownie później.',
						severity: 'error',
					});
				});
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
				gap={'10%'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px',
					},
				}}
			>
				<Grid
					item
					container
					md={6}
					justifyContent={'center'}
				>
					<Box
						position={'relative'}
						display={'flex'}
						flexDirection={'column'}
						gap={'64px'}
						padding={'80px 48px'}
						m={'40px 0px'}
						width={'100%'}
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
						{content.form ? (
							<Box
								component={'form'}
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'24px'}
							>
								<Typography
									textTransform={'uppercase'}
									fontSize={'30px !important'}
									fontWeight={'600'}
									color={palette.primary.main}
								>
									{content.form.header}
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
										display={'flex'}
										flexDirection={'column'}
										alignItems={'flex-start'}
										gap={'4px'}
										width={'100%'}
									>
										<InputLabel
											htmlFor='name'
											sx={{
												fontSize: '14px',
												fontWeight: '500',
												color: `${palette.primary.main}`,
											}}
										>
											Imię
										</InputLabel>
										<TextField
											id='name'
											size='small'
											required
											sx={{
												outline: '1px solid',
											}}
											fullWidth
											value={formInfo.name}
											error={sent && formValidation.nameError !== ''}
											onChange={nameHandler}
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
											htmlFor='surname'
											sx={{
												fontSize: '14px',
												fontWeight: '500',
												color: `${palette.primary.main}`,
											}}
										>
											Nazwisko
										</InputLabel>
										<TextField
											id='surname'
											size='small'
											required
											sx={{
												outline: '1px solid',
											}}
											fullWidth
											value={formInfo.lastname}
											error={sent && formValidation.lastnameError !== ''}
											onChange={lastnameHandler}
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
											required
											sx={{
												outline: '1px solid',
											}}
											fullWidth
											value={formInfo.password}
											error={sent && formValidation.passwordError !== ''}
											onChange={passwordHandler}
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
											htmlFor='password-confirm'
											sx={{
												fontSize: '14px',
												fontWeight: '500',
												color: `${palette.primary.main}`,
											}}
										>
											Powtórz hasło
										</InputLabel>
										<TextField
											id='password-confirm'
											type='password'
											size='small'
											required
											sx={{
												outline: '1px solid',
											}}
											fullWidth
											value={formInfo.passwordConfirm}
											error={
												sent &&
												formValidation.passwordConfirmError !== '' &&
												formInfo.password !== formInfo.passwordConfirm
											}
											onChange={passwordConfirmHandler}
										/>
									</Box>
								</Box>
								<Box
									display={'flex'}
									flexDirection={'column'}
									alignItems={'flex-start'}
									gap={'10px'}
									width={'100%'}
									sx={{
										'& span': {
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
									<FormControlLabel
										control={
											<Checkbox
												required
												checked={formInfo.acceptRegulations}
												onChange={acceptRegulationsHandler}
											/>
										}
										label={
											<Typography
												fontSize={'14px'}
												fontWeight={'600'}
												textTransform={'uppercase'}
												sx={{
													'& a': {
														fontWeight: '600',
														color: `${palette.secondary.main}`,
														textDecorationColor: `${palette.secondary.main}`,
													},
												}}
											>
												akceptuję{' '}
												<Link
													component={'a'}
													href={content.form.regulations_link ? content.form.regulations_link.url : ''}
													target={content.form.regulations_link.target}
												>
													{content.form.regulations_link.title}
												</Link>{' '}
												i{' '}
												<Link
													component={'a'}
													href={content.form.privacy_policy_link ? content.form.privacy_policy_link.url : ''}
													target={content.form.privacy_policy_link.target}
												>
													{content.form.privacy_policy_link.title}
												</Link>
												*
											</Typography>
										}
									/>
									<FormControlLabel
										control={
											<Checkbox
												checked={formInfo.newsletter}
												onChange={newsletterHandler}
											/>
										}
										label='wyrażam zgodę na zapisanie do newslettera'
										sx={{
											'& span': { fontSize: '14px !important' },
										}}
									/>
								</Box>
								<Button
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
									onClick={actionSend}
								>
									<ButtonLine />
									Zarejestruj się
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
								fontWeight={'600'}
								color={palette.primary.main}
							>
								masz już konto?
							</Typography>
							{content.form.login_link ? (
								<Link
									href={getRelativeLink(content.form.login_link.url)}
									target={content.form.login_link.target}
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
									{content.form.login_link.title}
								</Link>
							) : (
								''
							)}
						</Box>
					</Box>
				</Grid>
				<Grid
					item
					container
					flexDirection={'column'}
					alignItems={'center'}
					justifyContent={'flex-end'}
					gap={'32px'}
					position={'relative'}
					md={6}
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
						height={'100%'}
						gap={'80px'}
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
									maxHeight: { xs: '100%', xl: '750px' },
									objectFit: 'contain',
									width: '100%',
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

export default RegisterForm;
