import SnackbarContext from '@/store/snackbar-context';
import ButtonLine from '@/ui/icons/ButtonLine';
import {
	Box,
	Button,
	Checkbox,
	CircularProgress,
	FormControlLabel,
	Grid,
	IconButton,
	InputLabel,
	Link,
	MenuItem,
	Select,
	TextField,
	Typography,
	useTheme,
} from '@mui/material';
import React, { useContext, useState } from 'react';
import validator from 'validator';
import { createOrder } from '@/web/store-api';
import AuthContext from '@/store/auth-context';
import { v4 as uuidv4 } from 'uuid';
import ChooseTicket from '@/components/ChooseTicket';
import StoreContext from '@/store/store-context';
import ExtraTicket, { emailCheck, emptyFieldCheck, phoneCheck } from '@/components/ExtraTicket';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import slugify from 'slugify';
import { newsletterSignup } from '@/web/contact-api';

type Props = {
	content: any;
};

export const EXTRA_TICKETS_INIT = {
	firstName: '',
	lastName: '',
	phone: '',
	email: '',
	position: '',
};

const industryOptions = [
	'Automotive',
	'Tworzywa sztuczne',
	'Spożywcza',
	'Farmaceutyczna i kosmetyczna',
	'Przemysł ciężki',
	'Meblarska i drzewna',
	'Elektromaszynowa',
	'Budowlana',
	'Chemiczna i rolno-przetwórcza',
	'Poligraficzna',
	'Włókiennicza',
	'Edukacja i doradztwo',
	'Energetyczna',
];

const formErrors = {
	nameError: 'Wprowadź imię',
	lastnameError: 'Wprowadź nazwisko',
	emailError: 'Wprowadź poprawny email',
	phoneNumberError: 'Wprowadź numer telefonu',
	companyError: 'Wprowadź nazwę firmy',
	positionError: 'Wprowadź stanowisko',
	industryError: 'Wprowadź branżę',
	messageError: '',
	acceptRegulationsError: '',
	dataProcessingError: 'Wymagane zapoznanie się z informacją o przetwarzaniu danych osobowych',
	newsletterError: 'Wymagana zgoda zapisu na newsletter',
};

const BuyTicketForm = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	const { setMsg } = useContext(SnackbarContext);
	const [formInfo, setFormInfo] = useState({
		name: '',
		lastname: '',
		email: '',
		phoneNumber: '',
		company: '',
		position: '',
		industry: '',
		message: '',
		newsletter: false,
		acceptRegulations: false,
		dataProcessing: false,
	});
	const [formValidation, setFormValidation] = useState(formErrors);
	const [processingOrder, setProcessingOrder] = useState(false);
	const [ticketProduct, setTicketProduct] = useState(-1);
	const [reset, setReset] = useState(false);
	const { id, isLoggedIn } = useContext(AuthContext);
	const { product, clearProduct } = useContext(StoreContext);
	const [extraTickets, setExtraTickets] = useState<(typeof EXTRA_TICKETS_INIT)[]>([]);
	const [validated, setValidated] = useState(false);

	const handleExtraTicketsChange = (num: number) => {
		if (extraTickets.length + num === 15) {
			setMsg({ msg: 'Maksymalna liczba biletów to 15', severity: 'warning' });
			return;
		}
		if (num < 0) {
			const updatedTickets = [...extraTickets];
			updatedTickets.pop();
			setExtraTickets(updatedTickets);
		} else {
			setExtraTickets([...extraTickets, { ...EXTRA_TICKETS_INIT }]);
		}
	};

	const extraTicketsValueHandler = (index: number, value: string, field: keyof typeof EXTRA_TICKETS_INIT) => {
		const copy = [...extraTickets];
		if (EXTRA_TICKETS_INIT.hasOwnProperty(field)) {
			copy[index][field] = value;
		}
		setExtraTickets(copy);
	};

	const scrollToForm = () => {
		const form = document.getElementById('tickets-form');
		if (form) {
			form.scrollIntoView({ behavior: 'smooth' });
		}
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

	const phoneNumberHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				phoneNumberError: formErrors.phoneNumberError,
			});
		} else {
			setFormValidation({
				...formValidation,
				phoneNumberError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				phoneNumber: value,
			};
		});
	};

	const companyHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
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
		setFormInfo((prevState) => {
			return {
				...prevState,
				company: value,
			};
		});
	};

	const positionHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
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
		setFormInfo((prevState) => {
			return {
				...prevState,
				position: value,
			};
		});
	};

	const industryHandler = (e: { target: { value: any } }) => {
		const value = e.target.value;
		if (value.length < 1) {
			setFormValidation({
				...formValidation,
				industryError: formErrors.industryError,
			});
		} else {
			setFormValidation({
				...formValidation,
				industryError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				industry: value,
			};
		});
	};

	const messageHandler = (e: { target: { value: any } }) => {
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
		setFormInfo((prevState) => {
			return {
				...prevState,
				message: value,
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

	const acceptNewsletterHandler = (e: { target: { checked: any } }) => {
		const value = e.target.checked;
		setFormInfo((prevState) => {
			return {
				...prevState,
				newsletter: value,
			};
		});
	};

	const dataProcessingHandler = (e: { target: { checked: any } }) => {
		const value = e.target.checked;
		if (!value) {
			setFormValidation({
				...formValidation,
				dataProcessingError: formErrors.dataProcessingError,
			});
		} else {
			setFormValidation({
				...formValidation,
				dataProcessingError: '',
			});
		}
		setFormInfo((prevState) => {
			return {
				...prevState,
				dataProcessing: value,
			};
		});
	};

	const resetInputs = () => {
		setExtraTickets([]);
		setValidated(false);
		setFormValidation(formErrors);
		setFormInfo((prevState) => {
			return {
				...prevState,
				name: '',
				lastname: '',
				email: '',
				phoneNumber: '',
				company: '',
				position: '',
				industry: '',
				message: '',
				newsletter: false,
				acceptRegulations: false,
				dataProcessing: false,
			};
		});
	};

	const getActiveTicket = (active: any) => {
		setTicketProduct(active);
		setReset(false);
	};

	const validateExtraTickets = () => {
		let result = true;
		for (let index in extraTickets) {
			if (!emptyFieldCheck(extraTickets[index].firstName)) {
				setMsg({ msg: 'Pole imię jest wymagane', severity: 'warning' });
				result = false;
			}
			if (!emptyFieldCheck(extraTickets[index].lastName)) {
				setMsg({ msg: 'Pole nazwisko dla dodatkowego biletu jest wymagane', severity: 'warning' });
				result = false;
			}
			if (!emptyFieldCheck(extraTickets[index].position)) {
				setMsg({ msg: 'Pole stanowisko dla dodatkowego biletu jest wymagane', severity: 'warning' });
				result = false;
			}
			if (!emailCheck(extraTickets[index].email)) {
				setMsg({ msg: 'Pole email dla dodatkowego biletu jest nieprawidłowe', severity: 'warning' });
				result = false;
			}
			if (!phoneCheck(extraTickets[index].phone)) {
				setMsg({ msg: 'Pole telefon dla dodatkowego biletu jest nieprawidłowe', severity: 'warning' });
				result = false;
			}
		}
		return result;
	};

	const signUpToNewsletter = () => {
		if (formInfo.newsletter) {
			const data = {
				campaignId:
					content.newsletter.campaign_id && content.newsletter.campaign_id !== ''
						? content.newsletter.campaign_id
						: null,
				name: formInfo.name + ' ' + formInfo.lastname,
				email: formInfo.email,
				phone: formInfo.phoneNumber,
				company: formInfo.company,
				position: formInfo.position,
			};
			newsletterSignup(data, (error) => error)
				.then((res: any) => {})
				.catch((error: any) => {
					console.log(error);
				});
		}
	};

	const actionSend = (event: { preventDefault: () => void }) => {
		event.preventDefault();
		setValidated(true);
		if (!product?.productId || ticketProduct === -1) {
			setMsg({ msg: 'Wybierz bilet.', severity: 'warning' });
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
		if (formValidation.emailError !== '') {
			setMsg({ msg: formValidation.emailError, severity: 'warning' });
			return;
		}
		if (formValidation.phoneNumberError !== '') {
			setMsg({ msg: formValidation.phoneNumberError, severity: 'warning' });
			return;
		}
		if (formValidation.companyError !== '') {
			setMsg({ msg: formValidation.companyError, severity: 'warning' });
			return;
		}
		if (formValidation.positionError !== '') {
			setMsg({ msg: formValidation.positionError, severity: 'warning' });
			return;
		}
		if (content.show_industry && formValidation.industryError !== '') {
			setMsg({ msg: formValidation.industryError, severity: 'warning' });
			return;
		}
		if (formValidation.messageError !== '') {
			setMsg({ msg: formValidation.messageError, severity: 'warning' });
			return;
		}
		if (content.newsletter.required_newsletter && !formInfo.newsletter) {
			setMsg({ msg: formValidation.newsletterError, severity: 'warning' });
			return;
		}
		if (formValidation.acceptRegulationsError !== '') {
			setMsg({
				msg: formValidation.acceptRegulationsError,
				severity: 'warning',
			});
			return;
		}
		if (formValidation.dataProcessingError !== '') {
			setMsg({
				msg: formValidation.dataProcessingError,
				severity: 'warning',
			});
			return;
		}
		if (!validateExtraTickets()) {
			return;
		}
		isLoggedIn();
		setProcessingOrder(true);
		const sessionId = uuidv4();
		const orderData = {
			status: 'on-hold',
			payment_method: '',
			payment_method_title: '',
			set_paid: false,
			billing: {
				first_name: formInfo.name,
				last_name: formInfo.lastname,
				address_2: '',
				company: formInfo.company,
				country: 'PL',
				email: formInfo.email,
				phone: formInfo.phoneNumber,
			},
			shipping: {
				first_name: formInfo.name,
				last_name: formInfo.lastname,
				address_2: '',
				country: 'PL',
			},
			line_items: [
				{
					product_id: product?.productId,
					quantity: 1 + extraTickets.length,
				},
			],
			customer_id: id ? id : 0,
			customer_note: `Stanowisko: ${formInfo.position}, Branża: ${formInfo.industry}, Wiadomość: ${formInfo.message}`,
			meta_data: [
				{
					key: 'sessionId',
					value: sessionId,
				},
				{
					key: 'email',
					value: formInfo.email,
				},
				{
					key: 'eventId',
					value: product?.eventId,
				},
				{
					key: 'extraTickets',
					value: extraTickets,
				},
			],
		};

		signUpToNewsletter();
		createOrder(orderData)
			.then((res) => {
				if (res) {
					setProcessingOrder(false);
					setMsg({
						msg: 'Dziękujemy za złożenie wstępnego zamówienia. Sprawdź maila, aby uzyskać więcej informacji i zobaczyć kolejne kroki.',
						severity: 'success',
					});
					resetInputs();
					clearProduct();
					setTicketProduct(-1);
					setReset(true);
				} else {
					setReset(false);
					setProcessingOrder(false);
					setMsg({
						msg: 'Coś poszło nie tak! Spróbuj ponownie później.',
						severity: 'error',
					});
					clearProduct();
					setTicketProduct(-1);
				}
			})
			.catch((error) => {
				setReset(false);
				clearProduct();
				setTicketProduct(-1);
				setMsg({
					msg: 'Coś poszło nie tak! Spróbuj ponownie później.',
					severity: 'error',
				});
				console.log(error);
			});
	};

	return (
		<>
			<Box id={slugify(content.title)}>
				<ChooseTicket
					reset={reset}
					getActive={getActiveTicket}
					tickets={content.tickets}
					scrollToForm={scrollToForm}
				/>
			</Box>
			<Grid
				id={'tickets-form'}
				container
				justifyContent={'center'}
				bgcolor={palette.secondary.light}
			>
				<Grid
					item
					component={'form'}
					xs={12}
					lg={10}
					p={'80px 0px 80px'}
					display={'flex'}
					flexDirection={'column'}
					gap={'32px'}
					sx={{
						display: ticketProduct !== -1 || content.init_form_display ? 'flex' : 'none',
						[breakpoints.down('lg')]: {
							p: '80px 26px 80px',
						},
					}}
				>
					<Typography
						fontSize={'36px !important'}
						fontWeight={'500'}
						lineHeight={'44px'}
						color={palette.secondary.main}
						textAlign={'center'}
						textTransform={'uppercase'}
					>
						{+content.tickets[0].ticket.product.price !== 0 ? 'Kup bilet' : 'Zamów bilet'}
					</Typography>
					<Box
						display={'flex'}
						flexDirection={'column'}
						justifyContent={'center'}
						alignItems={'center'}
						p={'0'}
						gap={'40px'}
					>
						<Box
							display={'flex'}
							flexDirection={'column'}
							alignItems={'center'}
							p={'0'}
							gap={'24px'}
							width={'45%'}
							sx={{
								[breakpoints.down('lg')]: {
									width: '60%',
								},
								[breakpoints.down('md')]: {
									width: '70%',
								},
								[breakpoints.down('sm')]: {
									width: '90%',
								},
							}}
						>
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
									htmlFor='lastname'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										color: `${palette.primary.main}`,
									}}
								>
									Nazwisko
								</InputLabel>
								<TextField
									id='lastname'
									size='small'
									required
									sx={{
										outline: '1px solid',
									}}
									fullWidth
									value={formInfo.lastname}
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
									htmlFor='email'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										color: `${palette.primary.main}`,
									}}
								>
									E-mail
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
									htmlFor='phoneNumber'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										color: `${palette.primary.main}`,
									}}
								>
									Numer telefonu
								</InputLabel>
								<TextField
									id='phoneNumber'
									type='tel'
									size='small'
									required
									sx={{
										outline: '1px solid',
									}}
									fullWidth
									value={formInfo.phoneNumber}
									onChange={phoneNumberHandler}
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
									htmlFor='company'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										color: `${palette.primary.main}`,
									}}
								>
									Firma
								</InputLabel>
								<TextField
									id='company'
									size='small'
									required
									sx={{
										outline: '1px solid',
									}}
									fullWidth
									value={formInfo.company}
									onChange={companyHandler}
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
									htmlFor='position'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										color: `${palette.primary.main}`,
									}}
								>
									Stanowisko
								</InputLabel>
								<TextField
									id='position'
									size='small'
									required
									sx={{
										outline: '1px solid',
									}}
									fullWidth
									value={formInfo.position}
									onChange={positionHandler}
								/>
							</Box>
							{content.show_industry && (
								<Box
									display={'flex'}
									flexDirection={'column'}
									alignItems={'flex-start'}
									gap={'4px'}
									width={'100%'}
								>
									<InputLabel
										htmlFor='industry'
										sx={{
											fontSize: '14px',
											fontWeight: '500',
											color: `${palette.primary.main}`,
										}}
									>
										Branża
									</InputLabel>
									<Select
										id='industry'
										size='small'
										required
										sx={{
											outline: '1px solid',
										}}
										fullWidth
										value={formInfo.industry}
										onChange={industryHandler}
									>
										{industryOptions.map((industry) => (
											<MenuItem
												key={industry}
												value={industry}
											>
												{industry}
											</MenuItem>
										))}
									</Select>
								</Box>
							)}
							<Box
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'4px'}
								width={'100%'}
							>
								<InputLabel
									htmlFor='message'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										color: `${palette.primary.main}`,
									}}
								>
									Wiadomość
								</InputLabel>
								<TextField
									id='message'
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
									}}
									fullWidth
									value={formInfo.message}
									onChange={messageHandler}
								/>
							</Box>
							<Box
								display={'flex'}
								alignItems={'center'}
								justifyContent={'space-between'}
								width={'100%'}
							>
								<InputLabel
									htmlFor='tickets-number'
									sx={{
										fontSize: '14px',
										fontWeight: '500',
										width: '30%',
										color: `${palette.primary.main}`,
									}}
								>
									Liczba biletów
								</InputLabel>
								<TextField
									id='tickets-number'
									placeholder={'1'}
									type={'number'}
									InputProps={{ readOnly: true }}
									size='small'
									color='primary'
									sx={{
										width: '30%',
										'& textarea::placeholder': {
											fontSize: '14px',
										},
										outline: '1px solid',
									}}
									fullWidth
									value={extraTickets.length + 1}
								/>
								<Box
									sx={{
										display: 'flex',
										width: '30%',
										justifyContent: 'space-around',
									}}
								>
									<IconButton onClick={() => handleExtraTicketsChange(-1)}>
										<RemoveIcon />
									</IconButton>
									<IconButton onClick={() => handleExtraTicketsChange(1)}>
										<AddIcon />
									</IconButton>
								</Box>
							</Box>
							<Box
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'4px'}
								width={'100%'}
							>
								{extraTickets.map((ticket, i) => {
									return (
										<ExtraTicket
											key={'extra-ticket-' + i}
											index={i}
											ticket={ticket}
											validated={validated}
											valueChangeHandler={extraTicketsValueHandler}
										/>
									);
								})}
							</Box>
						</Box>
						<Box
							display={'flex'}
							flexDirection={'column'}
							alignItems={'flex-start'}
							p={'0'}
							gap={'24px'}
							width={'45%'}
							sx={{
								[breakpoints.down('lg')]: {
									width: '60%',
								},
								[breakpoints.down('md')]: {
									width: '70%',
								},
								[breakpoints.down('sm')]: {
									width: '90%',
								},
							}}
						>
							{content.newsletter.text && (
								<FormControlLabel
									control={
										<Checkbox
											checked={formInfo.newsletter}
											sx={{
												'& svg path': {
													fill: formInfo.newsletter ? palette.secondary.main : palette.primary.main,
												},
											}}
											onChange={acceptNewsletterHandler}
										/>
									}
									label={
										<Typography
											fontSize={'14px'}
											fontWeight={'400'}
											color={palette.primary.main}
											sx={{
												my: 'auto',
											}}
										>
											{content.newsletter.text ? content.newsletter.text : ''}
										</Typography>
									}
									sx={{
										display: 'flex',
										alignItems: 'center',
										cursor: 'default',
									}}
								/>
							)}
							<FormControlLabel
								control={
									<Checkbox
										checked={formInfo.acceptRegulations}
										sx={{
											'& svg path': {
												fill: formInfo.acceptRegulations ? palette.secondary.main : palette.primary.main,
											},
										}}
										onChange={acceptRegulationsHandler}
									/>
								}
								label={
									<Typography
										fontSize={'14px'}
										fontWeight={'400'}
										color={palette.primary.main}
										sx={{
											my: 'auto',
											'& a': {
												color: `${palette.primary.main}`,
												textDecorationColor: `${palette.primary.main}`,
											},
										}}
									>
										{content.regulations.text ? content.regulations.text : ''}{' '}
										<Link
											component={'a'}
											href={content.regulations.link ? content.regulations.link : ''}
											target={'_blank'}
										>
											Przeczytaj całość
										</Link>
									</Typography>
								}
								sx={{
									display: 'flex',
									alignItems: 'flex-start',
									cursor: 'default',
								}}
							/>
							<FormControlLabel
								control={
									<Checkbox
										checked={formInfo.dataProcessing}
										sx={{
											'& svg path': {
												fill: formInfo.dataProcessing ? palette.secondary.main : palette.primary.main,
											},
										}}
										onChange={dataProcessingHandler}
									/>
								}
								label={
									<Typography
										fontSize={'14px'}
										fontWeight={'400'}
										color={palette.primary.main}
										sx={{
											my: 'auto',
											'& a': {
												color: `${palette.primary.main}`,
												textDecorationColor: `${palette.primary.main}`,
											},
										}}
									>
										{content.data_processing.text ? content.data_processing.text : ''}
										<br />
										<Link
											component={'a'}
											href={content.data_processing.link ? content.data_processing.link : ''}
											target={'_blank'}
										>
											Przeczytaj całość
										</Link>
									</Typography>
								}
								sx={{
									display: 'flex',
									alignItems: 'flex-start',
									cursor: 'default',
								}}
							/>
							{content.links &&
								content.links.map((link: any, index: number) => (
									<Link
										key={index}
										component={'a'}
										href={link.link.url}
										target={'_blank'}
										sx={{
											fontSize: '14px',
											fontWeight: '400',
											lineHeight: '17px',
											color: palette.primary.main,
											textDecorationColor: palette.primary.main,
										}}
									>
										{link.link.title ? link.link.title : ''}
									</Link>
								))}
						</Box>
						<Box
							display={'flex'}
							justifyContent={'center'}
						>
							{processingOrder ? (
								<Box
									color='secondary'
									sx={{ display: 'flex', justifyContent: 'center' }}
								>
									<CircularProgress />
								</Box>
							) : (
								<Button
									type='submit'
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
										fontFamily: typography.body1.fontFamily,
										'&:hover': {
											borderColor: 'secondary.main',
											bgcolor: 'transparent',
										},
										transition: 'all .15s ease-in-out',
									}}
									onClick={actionSend}
								>
									<ButtonLine />
									{+content.tickets[0].ticket.product.price !== 0 ? 'Kup i przejdź do płatności' : 'Zamów bilet'}
								</Button>
							)}
						</Box>
					</Box>
				</Grid>
			</Grid>
		</>
	);
};

export default BuyTicketForm;
