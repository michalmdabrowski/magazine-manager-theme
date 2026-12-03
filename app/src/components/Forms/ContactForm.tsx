import React, { useContext, useState } from 'react';
import { Alert, Box, Button, Checkbox, debounce, InputLabel, TextField, useTheme } from '@mui/material';
import theme from '@/styles/theme';
import ButtonLine from '@/ui/icons/ButtonLine';
import { sendMail } from '@/web/contact-api';
import validator from 'validator';
import { useDebounce } from 'use-debounce';
import SnackbarContext from '@/store/snackbar-context';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';

const formErrors = {
	nameError: 'Wprowadź imię',
	emailError: 'Wprowadź poprawny email',
	messageError: 'Puste pole wiadomości',
};

type Props = {
	agreementsText: string[];
};
const ContactForm = ({ agreementsText }: Props) => {
	const [validated, setValidated] = useState(false);
	const { palette } = useTheme();
	const { setMsg } = useContext(SnackbarContext);
	const [agreements, setAgreements] = useState(Array(agreementsText.length).fill(false));
	const [message, setMessage] = useState({
		name: '',
		email: '',
		message: '',
	});

	const [formValidation, setFormValidation] = useState(formErrors);

	const handleAgreementChange = (index: number) => {
		const updateAgreements = [...agreements];
		updateAgreements[index] = !updateAgreements[index];
		setAgreements(updateAgreements);
	};
	const nameChangeHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 2) {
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
		setMessage((prevState) => {
			return {
				...prevState,
				name: value,
			};
		});
	};

	const emailChangeHandler = (e: { target: { value: any } }) => {
		const value = e.target.value.trim();
		if (value.length < 2) {
			setFormValidation({
				...formValidation,
				emailError: formErrors.emailError,
			});
		} else {
			setFormValidation({
				...formValidation,
				emailError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				email: value,
			};
		});
	};

	const messageChangeHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				messageError: formErrors.messageError,
			});
		} else {
			setFormValidation({
				...formValidation,
				messageError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				message: value,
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
		for (const field in message) {
			// @ts-ignore
			const fieldValue = message[field];
			if (fieldValue === '') {
				isValid = false;
			}
		}
		return isValid;
	};

	const resetInputs = () => {
		setMessage((prevState) => {
			return {
				...prevState,
				name: '',
				email: '',
				message: '',
			};
		});
	};

	const actionSend = (event: { preventDefault: () => void }) => {
		setValidated(true);
		event.preventDefault();

		if (!validateForm()) {
			setMsg({
				msg: 'Wypełnij wszystkie pola formularza.',
				severity: 'warning',
			});
			return;
		}
		if (!validator.isEmail(message.email)) {
			setMsg({ msg: 'Wprowadź poprawny email.', severity: 'warning' });
			return;
		}
		if (agreements.includes(false)) {
			setMsg({ msg: 'Zazanacz wymagane zgody', severity: 'warning' });
			return;
		}
		if (message) {
			sendMail(message, (error) => error)
				.then((res: any) => {
					setMsg({
						msg: 'Dziękujemy za wysłanie wiadomości.',
						severity: 'info',
					});
					resetInputs();
				})
				.catch((error: any) => {
					setMsg({
						msg: 'Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.',
						severity: 'error',
					});
				});
		}
	};

	return (
		<>
			<Box
				component='form'
				sx={{
					width: '40%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					[theme.breakpoints.down('md')]: {
						width: '100%',
					},
				}}
			>
				<Box sx={{ width: '100%' }}>
					<InputLabel
						htmlFor='imie'
						sx={{
							fontSize: '14px',
							color: 'primary',
							fontWeight: '500',
						}}
					>
						Imię
					</InputLabel>
					<TextField
						id='imie'
						placeholder='Wpisz swoje imię'
						size='small'
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							outline: '1px solid',
							outlineColor: validated && formValidation.nameError !== '' ? 'red' : 'black',
							color: 'primary',
							mb: '30px',
						}}
						fullWidth
						value={message.name}
						error={validated && formValidation.nameError !== ''}
						onChange={nameChangeHandler}
					/>
				</Box>
				<Box sx={{ width: '100%' }}>
					<InputLabel
						htmlFor='email'
						sx={{
							fontSize: '14px',
							color: 'primary',
							fontWeight: '500',
						}}
					>
						E-mail
					</InputLabel>
					<TextField
						id='email'
						placeholder='Wpisz swój adres e-mail'
						type='email'
						size='small'
						required
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							outline: '1px solid',
							outlineColor: validated && formValidation.nameError !== '' ? 'red' : 'black',
							color: 'primary',
							mb: '30px',
						}}
						fullWidth
						value={message.email}
						error={validated && formValidation.emailError !== ''}
						onChange={emailChangeHandler}
					/>
				</Box>
				<Box sx={{ width: '100%' }}>
					<InputLabel
						htmlFor='wiadomosc'
						sx={{
							fontSize: '14px',
							color: 'primary',
							fontWeight: '500',
						}}
					>
						Wiadomość
					</InputLabel>
					<TextField
						id='wiadomosc'
						placeholder='Napisz wiadomość'
						multiline
						rows={6}
						size='small'
						color='primary'
						sx={{
							'& textarea::placeholder': {
								fontSize: '14px',
							},
							outline: '1px solid',
							outlineColor: validated && formValidation.nameError !== '' ? 'red' : 'black',
							mb: '30px',
						}}
						fullWidth
						value={message.message}
						error={validated && formValidation.messageError !== ''}
						onChange={messageChangeHandler}
					/>
				</Box>
				<FormGroup
					sx={{
						mb: '30px',
						gap: '10px',
					}}
				>
					{agreementsText.length > 0 &&
						agreementsText.map((a: any, i: number) => {
							return (
								<FormControlLabel
									key={'checkbox-' + i}
									sx={{
										'& .MuiFormControlLabel-label': { fontSize: '14px' },
									}}
									control={
										<Checkbox
											required
											size={'small'}
											checked={agreements[i]}
											onChange={() => handleAgreementChange(i)}
											sx={{
												color: validated && !agreements[i] ? 'red' : palette.primary.main,
												'&.Mui-checked': {
													color: palette.secondary.main,
												},
												'& span': {
													fontSize: '12px',
												},
											}}
										/>
									}
									label={agreementsText[i]}
								/>
							);
						})}
				</FormGroup>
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
					onClick={actionSend}
				>
					<ButtonLine />
					Wyślij wiadomość
				</Button>
			</Box>
		</>
	);
};

export default ContactForm;
