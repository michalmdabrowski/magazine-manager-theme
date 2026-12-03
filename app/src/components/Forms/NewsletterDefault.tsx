import { Box, Checkbox, Grid, InputLabel, TextField, Typography, useMediaQuery, useTheme } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import { useContext, useState } from 'react';
import MainButton from '@/ui/MainButton';
import { newsletterSignup } from '@/web/contact-api';
import validator from 'validator';
import SnackbarContext from '@/store/snackbar-context';
import { cleanUpHtml } from '@/utils/string-tools';
import Link from 'next/link';
import React from 'react';

type Props = {
	content: any;
	isArticle?: boolean;
};

const formErrors = {
	firstNameError: 'Wprowadź poprawne imię.',
	lastNameError: 'Wprowadź poprawne nazwisko.',
	emailError: 'Wprowadź poprawny email.',
	phoneError: 'Wprowadź poprawny numer telefonu.',
	companyError: 'Wprowadź poprawną nazwę firmy.',
	positionError: 'Wprowadź poprawną nazwę stanowiska.',
};

const NewsletterDefault = ({ content, isArticle = false }: Props) => {
	const appName = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';
	const agreementsNumber =
		content?.newsletter_agreements && content.newsletter_agreements.length > 0
			? content.newsletter_agreements.length
			: 0;
	const clean: any = cleanUpHtml(content.text);
	const { typography, palette } = useTheme();
	const [touched, setTouched] = useState(false);
	const [validated, setValidated] = useState(false);
	const [agreements, setAgreements] = useState(Array(agreementsNumber).fill(false));
	const { setMsg } = useContext(SnackbarContext);
	const [message, setMessage] = useState({
		firstName: '',
		lastName: '',
		email: '',
		phone: '',
		company: '',
		position: '',
	});

	const isSmart = appName.toLowerCase() === 'smart business';

	const getNewsletterPlaceholder = () => {
		switch (appName.toLowerCase()) {
			case 'transport manager':
				return 'url(/images/newsletter-placeholder.png)';
			case 'production manager':
				return 'url(/images/newsletter-placeholder.png)';
			case 'smart business':
				return 'url(/images/newsletter-smart-placeholder.png)';
			default:
				return 'url(/images/newsletter-placeholder.png)';
		}
	};

	const getNewsletterPlaceholderSmall = () => {
		switch (appName.toLowerCase()) {
			case 'transport manager':
				return 'url(/images/newsletter-placeholder.png)';
			case 'production manager':
				return 'url(/images/newsletter-placeholder.png)';
			case 'smart business':
				return 'url(/images/newsletter-smart-placeholder-min.png)';
			default:
				return 'url(/images/newsletter-placeholder.png)';
		}
	};

	const [formValidation, setFormValidation] = useState(formErrors);

	const firstNameChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (value.trim().length < 2) {
			setFormValidation({
				...formValidation,
				firstNameError: formErrors.firstNameError,
			});
		} else {
			setFormValidation({
				...formValidation,
				firstNameError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				firstName: value,
			};
		});
	};

	const lastNameChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (value.trim().length < 2) {
			setFormValidation({
				...formValidation,
				lastNameError: formErrors.lastNameError,
			});
		} else {
			setFormValidation({
				...formValidation,
				lastNameError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				lastName: value,
			};
		});
	};

	const emailChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value.trim();
		const re = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;
		if (!re.test(value)) {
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

	const companyChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (value.trim().length < 2) {
			setFormValidation({
				...formValidation,
				companyError: formErrors.companyError,
			});
		} else {
			setFormValidation({
				...formValidation,
				companyError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				company: value,
			};
		});
	};

	const positionChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (value.trim().length < 2) {
			setFormValidation({
				...formValidation,
				positionError: formErrors.positionError,
			});
		} else {
			setFormValidation({
				...formValidation,
				positionError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				position: value,
			};
		});
	};

	const phoneChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value.replace(/\D/g, '');
		let re = /^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{3})$/;
		if (value.length > 0 && !re.test(value)) {
			setFormValidation({
				...formValidation,
				phoneError: 'Wprowadź poprawny numer telefonu.',
			});
		} else {
			setFormValidation({
				...formValidation,
				phoneError: '',
			});
		}
		setMessage((prevState) => {
			return {
				...prevState,
				phone: value,
			};
		});
	};

	const validateForm = () => {
		let isValid = true;
		const notMandatoryFields = [] as string[];

		for (const error in formValidation) {
			// @ts-ignore
			const fieldValue = formValidation[error];
			if (isSmart) {
				if (fieldValue !== '') {
					isValid = false;
				}
			} else {
				if (error === 'phoneError' && fieldValue === 'Wprowadź poprawny numer telefonu.') {
				} else if (fieldValue !== '') {
					isValid = false;
				}
			}
		}

		for (const field in message) {
			if (notMandatoryFields.includes(field)) {
				continue;
			}
			// @ts-ignore
			const fieldValue = message[field];
			if (isSmart) {
				if (fieldValue === '') {
					isValid = false;
				}
			} else {
				if (field === 'phone' && fieldValue === '') {
				} else if (fieldValue === '') {
					isValid = false;
				}
			}
		}
		return isValid;
	};

	const resetInputs = () => {
		setMessage((prevState) => {
			return {
				...prevState,
				firstName: '',
				lastName: '',
				email: '',
				phone: '',
				company: '',
				position: '',
			};
		});
		setAgreements(Array(agreementsNumber).fill(false));
		setValidated(false);
		setFormValidation(formErrors);
	};

	const handleClick = (event: { preventDefault: () => void }) => {
		setValidated(true);
		event.preventDefault();

		if (!validateForm()) {
			setMsg({
				msg: 'Wypełnij wymagane pola formularza.',
				severity: 'warning',
			});
			return;
		}
		if (!validator.isEmail(message.email)) {
			setMsg({ msg: 'Wprowadź poprawny email.', severity: 'warning' });
			return;
		}
		if (isSmart && message.phone != '' && !validator.isMobilePhone(message.phone)) {
			setMsg({ msg: 'Wprowadź poprawny numer telefonu.', severity: 'warning' });
			return;
		}
		if (agreements.includes(false)) {
			setMsg({ msg: 'Zazanacz wymagane zgody', severity: 'warning' });
			return;
		}
		if (message) {
			const data = {
				name: message.firstName + ' ' + message.lastName,
				event: 'newsletter',
				...message,
			};
			newsletterSignup(data, (error) => error)
				.then((res: any) => {
					setMsg({
						msg: 'Dziękujemy za zapisanie się do Newslettera.',
						severity: 'info',
					});
					resetInputs();
				})
				.catch((error: any) => {
					console.log(error);
					setMsg({
						msg: 'Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.',
						severity: 'error',
					});
				});
		}
	};

	const handleAgreementChange = (index: number) => {
		const updateAgreements = [...agreements];
		updateAgreements[index] = !updateAgreements[index];
		setAgreements(updateAgreements);
	};

	const renderLabelWithLinks = (label: string, link: string) => {
		if (link) {
			return (
				<Typography
					component='span'
					sx={{ fontSize: '14px', '& a': { textDecoration: 'none', color: 'inherit' } }}
				>
					<Link
						href={link}
						target='_blank'
						rel='noopener noreferrer'
					>
						{label}
					</Link>
				</Typography>
			);
		}
		return (
			<Typography
				component='span'
				sx={{ fontSize: '14px' }}
			>
				{label}
			</Typography>
		);
	};

	return (
		<Grid
			container
			id={'newsletter'}
			component='form'
			margin='0 auto'
			bgcolor={palette.customColors.main}
			mt={8}
			mb={8}
			sx={{
				flexDirection: { xs: 'column', md: 'row' },
				borderRadius: '20px',
				width: { xs: '90%', sm: '94%', md: '95%', lg: isArticle ? '100%' : '83%' },
			}}
		>
			<Grid
				item
				container
				xs={12}
				md={6}
				alignItems='center'
				justifyContent='center'
				sx={{
					minHeight: { xs: '90vw', sm: '94vw', md: '100%', lg: isArticle ? '100%' : '83%' },
					backgroundPosition: 'center',
					backgroundSize: { xs: 'contain', md: 'cover' },
					backgroundRepeat: 'no-repeat',
					borderRadius: { xs: '20px 20px  0 0', md: '20px 0  0 20px' },
					'@media screen and (max-width:900px)': {
						backgroundImage: content?.logo?.url ? `url(${content?.logo?.url})` : getNewsletterPlaceholder(),
					},
					'@media screen and (min-width:900px) and (max-width:1380px)': {
						backgroundImage: content?.logo_min?.url
							? `url(${content?.logo_min?.url})`
							: getNewsletterPlaceholderSmall(),
					},
					'@media screen and (min-width:1380px)': {
						backgroundImage: content?.logo?.url ? `url(${content?.logo?.url})` : getNewsletterPlaceholder(),
					},
				}}
			></Grid>
			<Grid
				item
				xs={12}
				md={6}
				pl={4}
				p='20px 40px 20px 40px'
			>
				<Box sx={{ width: '100%', mb: '30px' }}>
					<InputLabel
						htmlFor='imie'
						sx={{
							fontSize: '14px',
							color: palette.primary.main,
							fontWeight: '500',
							fontFamily: typography.h6.fontFamily,
						}}
					>
						Imię*
					</InputLabel>
					<TextField
						id='imie'
						size='small'
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							'.MuiOutlinedInput-notchedOutline': {
								borderRadius: 0,
								borderColor: palette.primary.main,
							},
						}}
						fullWidth
						required
						value={message.firstName}
						error={validated && formValidation.firstNameError !== ''}
						onChange={firstNameChangeHandler}
						onBlur={() => setTouched(true)}
					/>
					<Typography
						sx={{
							fontSize: '13px',
							fontFamily: typography.h6.fontFamily,
							pt: '6px',
						}}
					>
						{validated && formValidation.firstNameError !== '' ? formValidation.firstNameError : ''}
					</Typography>
				</Box>
				<Box sx={{ width: '100%', mb: '30px' }}>
					<InputLabel
						htmlFor='lastname'
						sx={{
							fontSize: '14px',
							color: palette.primary.main,
							fontWeight: '500',
							fontFamily: typography.h6.fontFamily,
						}}
					>
						Nazwisko*
					</InputLabel>
					<TextField
						id='imie'
						size='small'
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							'.MuiOutlinedInput-notchedOutline': {
								borderRadius: 0,
								borderColor: palette.primary.main,
							},
						}}
						fullWidth
						required
						value={message.lastName}
						error={validated && formValidation.lastNameError !== ''}
						onChange={lastNameChangeHandler}
						onBlur={() => setTouched(true)}
					/>
					<Typography
						sx={{
							fontSize: '13px',
							fontFamily: typography.h6.fontFamily,
							pt: '6px',
						}}
					>
						{validated && formValidation.lastNameError !== '' ? formValidation.lastNameError : ''}
					</Typography>
				</Box>
				<Box sx={{ width: '100%', mb: '30px' }}>
					<InputLabel
						htmlFor='email'
						sx={{
							fontSize: '14px',
							color: palette.primary.main,
							fontWeight: '500',
							fontFamily: typography.h6.fontFamily,
						}}
					>
						E-mail*
					</InputLabel>
					<TextField
						id='email'
						type='email'
						size='small'
						required
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							'.MuiOutlinedInput-notchedOutline': {
								borderRadius: 0,
								borderColor: palette.primary.main,
							},
						}}
						fullWidth
						value={message.email}
						error={validated && formValidation.emailError !== ''}
						onChange={emailChangeHandler}
						onBlur={() => setTouched(true)}
					/>
					<Typography
						sx={{
							fontSize: '13px',
							fontFamily: typography.h6.fontFamily,
							pt: '6px',
						}}
					>
						{validated && formValidation.emailError !== '' ? formValidation.emailError : ''}
					</Typography>
				</Box>
				{isSmart && (
					<Box sx={{ width: '100%', mb: '30px' }}>
						<InputLabel
							htmlFor='telefon'
							sx={{
								fontSize: '14px',
								color: palette.primary.main,
								fontWeight: '500',
								fontFamily: typography.h6.fontFamily,
							}}
						>
							Numer telefonu*
						</InputLabel>
						<TextField
							id='telefon'
							rows={6}
							size='small'
							color='primary'
							sx={{
								'& input::placeholder': {
									fontSize: '14px',
								},
								'.MuiOutlinedInput-notchedOutline': {
									borderRadius: 0,
									borderColor: palette.primary.main,
								},
							}}
							fullWidth
							value={message.phone}
							error={validated && formValidation.phoneError !== ''}
							onChange={phoneChangeHandler}
						/>
						<Typography
							sx={{
								fontSize: '13px',
								fontFamily: typography.h6.fontFamily,
								pt: '6px',
							}}
						>
							{validated && formValidation.phoneError !== '' ? formValidation.phoneError : ''}
						</Typography>
					</Box>
				)}
				<Box sx={{ width: '100%', mb: '30px' }}>
					<InputLabel
						htmlFor='firma'
						sx={{
							fontSize: '14px',
							color: palette.primary.main,
							fontWeight: '500',
							fontFamily: typography.h6.fontFamily,
						}}
					>
						Nazwa firmy*
					</InputLabel>
					<TextField
						id='firma'
						rows={6}
						size='small'
						color='primary'
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							'.MuiOutlinedInput-notchedOutline': {
								borderRadius: 0,
								borderColor: palette.primary.main,
							},
						}}
						fullWidth
						error={validated && formValidation.companyError !== ''}
						value={message.company}
						onChange={companyChangeHandler}
					/>
					<Typography
						sx={{
							fontSize: '13px',
							fontFamily: typography.h6.fontFamily,
							pt: '6px',
						}}
					>
						{validated && formValidation.companyError !== '' ? formValidation.companyError : ''}
					</Typography>
				</Box>
				<Box sx={{ width: '100%', mb: '20px' }}>
					<InputLabel
						htmlFor='position'
						sx={{
							fontSize: '14px',
							color: palette.primary.main,
							fontWeight: '500',
							fontFamily: typography.h6.fontFamily,
						}}
					>
						Stanowisko*
					</InputLabel>
					<TextField
						id='position'
						rows={6}
						size='small'
						color='primary'
						sx={{
							'& input::placeholder': {
								fontSize: '14px',
							},
							'.MuiOutlinedInput-notchedOutline': {
								borderRadius: 0,
								borderColor: palette.primary.main,
							},
						}}
						fullWidth
						error={validated && formValidation.positionError !== ''}
						value={message.position}
						onChange={positionChangeHandler}
					/>
					<Typography
						sx={{
							fontSize: '13px',
							fontFamily: typography.h6.fontFamily,
							pt: '6px',
						}}
					>
						{validated && formValidation.positionError !== '' ? formValidation.positionError : ''}
					</Typography>
				</Box>
				<Typography
					sx={{
						fontSize: '14px',
						color: palette.primary.main,
						fontWeight: '500',
						mb: '20px',
						fontFamily: typography.h6.fontFamily,
					}}
				>
					*Pole obowiązkowe
				</Typography>
				<FormGroup sx={{ gap: '10px' }}>
					{Array(agreementsNumber)
						.fill(1)
						.map((a: any, i: number) => {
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
									label={renderLabelWithLinks(
										content?.newsletter_agreements[i].newsletter_agreement,
										content?.newsletter_agreements[i].link,
									)}
								/>
							);
						})}
				</FormGroup>
				<Box
					textAlign='right'
					mt={3}
				>
					<MainButton
						type='submit'
						title='Zapisz się'
						color={palette.primary.main}
						borderColor={palette.primary.main}
						onClick={handleClick}
					/>
				</Box>
			</Grid>
		</Grid>
	);
};

export default NewsletterDefault;
