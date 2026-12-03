import { Box, Grid, InputLabel, TextField, Typography, useTheme } from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import AuthContext from '@/store/auth-context';
import validator from 'validator';
import isPostalCode = validator.isPostalCode;
import SnackbarContext from '@/store/snackbar-context';

const FIRST_NAME_ERROR = 'Imię musi zawierać conajmniej dwa znaki';
const LAST_NAME_ERROR = 'Nazwisko musi zawierać conajmniej dwa znaki';
const COMPANY_ERROR = 'Niepoprawny nazwa firmy';
const TIN_ERROR = 'Niepoprawny nip';
const FIRST_ADDRESS_LINE_ERROR = 'Niepoprawny ulica i nr';
const ZIP_CODE_ERROR = 'Niepoprawny kod pocztowy';
const CITY_ERROR = 'Niepoprawna nazwa miasta';

type PaymentsData = {
	billingFirstName: { value: string };
	billingLastName: { value: string };
	city: { value: string };
	company: { value: string };
	firstAddressLine: { value: string };
	tin: { value: string };
	zipCode: { value: string };
	message: { value: string };
};

type FieldType = {
	value: string;
	error?: string;
};

type InputTextFieldProps = {
	id: string;
	title: string;
	field: FieldType;
	validated: boolean;
	onChange: (event: any) => void;
	sx?: any;
};

type PaymentsFormProps = {
	data: PaymentsData;
	onCheckFormResult: (result: boolean, paymentsData: PaymentsData) => void;
	runCheck: boolean;
	ticketOrder: boolean;
};

const InputTextField = ({ id, title, field, validated, onChange, sx }: InputTextFieldProps) => {
	const { palette } = useTheme();
	return (
		<Box
			display={'flex'}
			flexDirection={'column'}
			alignItems={'flex-start'}
			gap={'4px'}
			width={'100%'}
			sx={{ mt: 2, ...sx }}
		>
			<InputLabel
				htmlFor={id}
				sx={{
					fontSize: '14px',
					fontWeight: '500',
					color: `${palette.primary.main}`,
				}}
			>
				{title}
			</InputLabel>
			<TextField
				id={id}
				type='text'
				size='small'
				required={true}
				sx={{
					outline: !(validated && !!field.error) ? '1px solid' : 'none',
				}}
				fullWidth
				value={field.value}
				error={validated && !!field.error}
				helperText={field.error}
				onChange={onChange}
			/>
		</Box>
	);
};

const PaymentsForm = ({ data, onCheckFormResult, runCheck, ticketOrder }: PaymentsFormProps) => {
	const { palette } = useTheme();
	const { billingAddress } = useContext(AuthContext);
	const { setMsg } = useContext(SnackbarContext);
	const [company, setCompany] = useState<FieldType>({ value: data.company.value });
	const [tin, setTin] = useState<FieldType>({ value: data.tin.value });
	const [firstAddressLine, setFirstAddressLine] = useState<FieldType>({ value: data.firstAddressLine.value });
	const [zipCode, setZipCode] = useState<FieldType>({ value: data.zipCode.value });
	const [city, setCity] = useState<FieldType>({ value: data.city.value });
	const [billingFirstName, setBillingFirstName] = useState<FieldType>({ value: data.billingFirstName.value });
	const [billingLastName, setBillingLastName] = useState<FieldType>({ value: data.billingLastName.value });
	const [message, setMessage] = useState<FieldType>({ value: '' });
	const [formValidated, setFormValidated] = useState(false);

	useEffect(() => {
		setCompany({ value: data.company.value });
		setTin({ value: data.tin.value });
		setFirstAddressLine({ value: data.firstAddressLine.value });
		setZipCode({ value: data.zipCode.value });
		setCity({ value: data.city.value });
		setBillingFirstName({ value: data.billingFirstName.value });
		setBillingLastName({ value: data.billingLastName.value });
	}, [data]);

	useEffect(() => {
		if (runCheck) {
			saveBillingAddress();
		}
	}, [runCheck]);

	const companyChangeHandler = (event: any) => {
		const value = event.target.value;
		if (value.trim().length >= 2) {
			setCompany({ value: value });
		} else {
			setCompany({ value: value, error: COMPANY_ERROR });
		}
	};

	const tinChangeHandler = (event: any) => {
		const value = event.target.value;
		if (value.trim().length === 10) {
			setTin({ value: value });
		} else {
			setTin({ value: value, error: TIN_ERROR });
		}
	};

	const firstAddressLineChangeHandler = (event: any) => {
		const value = event.target.value;
		if (/[a-z]/i.test(value) && /\d/.test(value)) {
			setFirstAddressLine({ value: value });
		} else {
			setFirstAddressLine({ value: value, error: FIRST_ADDRESS_LINE_ERROR });
		}
	};

	const zipCodeChangeHandler = (event: any) => {
		const value = event.target.value;
		if (isPostalCode(value, 'PL')) {
			setZipCode({ value: value });
		} else {
			setZipCode({ value: value, error: ZIP_CODE_ERROR });
		}
	};

	const cityChangeHandler = (event: any) => {
		const value = event.target.value;
		if (value.trim().length > 2) {
			setCity({ value: value });
		} else {
			setCity({ value: value, error: CITY_ERROR });
		}
	};

	const messageChangeHandler = (event: any) => {
		const value = event.target.value;
		if (value.trim().length > 2) {
			setMessage({ value: value });
		} else {
			setMessage({ value: value, error: CITY_ERROR });
		}
	};

	const billingFirstNameChangeHandler = (event: any) => {
		const value = event.target.value;
		if (value.trim().length > 2) {
			setBillingFirstName({ value: value });
		} else {
			setBillingFirstName({ value: value, error: FIRST_NAME_ERROR });
		}
	};

	const billingLastNameChangeHandler = (event: any) => {
		const value = event.target.value;
		if (value.trim().length > 2) {
			setBillingLastName({ value: value });
		} else {
			setBillingLastName({ value: value, error: LAST_NAME_ERROR });
		}
	};

	const saveBillingAddress = () => {
		setFormValidated(true);
		if (billingFirstName.value == '' || billingFirstName.value == undefined || !!billingFirstName.error) {
			setMsg({ msg: FIRST_NAME_ERROR, severity: 'warning' });
			setBillingFirstName({ value: billingFirstName.value, error: FIRST_NAME_ERROR });
			onCheckFormResult(false, {} as PaymentsData);
			return;
		}
		if (billingLastName.value == '' || billingLastName.value == undefined || !!billingLastName.error) {
			setMsg({ msg: LAST_NAME_ERROR, severity: 'warning' });
			onCheckFormResult(false, {} as PaymentsData);
			setBillingLastName({ value: billingLastName.value, error: LAST_NAME_ERROR });
			return;
		}
		if (company.value !== '' && !!company.error) {
			setMsg({ msg: COMPANY_ERROR, severity: 'warning' });
			onCheckFormResult(false, {} as PaymentsData);
			return;
		}
		if (tin.value !== '' && !!tin.error) {
			setMsg({ msg: TIN_ERROR, severity: 'warning' });
			onCheckFormResult(false, {} as PaymentsData);
			return;
		}
		if (firstAddressLine.value == '' || firstAddressLine.value == undefined || !!firstAddressLine.error) {
			setMsg({ msg: FIRST_ADDRESS_LINE_ERROR, severity: 'warning' });
			onCheckFormResult(false, {} as PaymentsData);
			setFirstAddressLine({ value: firstAddressLine.value, error: FIRST_ADDRESS_LINE_ERROR });
			return;
		}
		if (zipCode.value == '' || zipCode.value == undefined || !!zipCode.error) {
			setMsg({ msg: ZIP_CODE_ERROR, severity: 'warning' });
			onCheckFormResult(false, {} as PaymentsData);
			setZipCode({ value: zipCode.value, error: ZIP_CODE_ERROR });
			return;
		}
		if (city.value == '' || city.value == undefined || !!city.error) {
			setMsg({ msg: CITY_ERROR, severity: 'warning' });
			onCheckFormResult(false, {} as PaymentsData);
			setCity({ value: city.value, error: CITY_ERROR });
			return;
		}

		onCheckFormResult(true, {
			billingFirstName: billingFirstName,
			billingLastName: billingLastName,
			firstAddressLine: firstAddressLine,
			company: company,
			tin: tin,
			zipCode: zipCode,
			city: city,
			message: message,
		});
	};

	return (
		<Grid
			container
			item
			flexDirection={'column'}
		>
			<Typography
				variant={'h5'}
				mt={8}
			>
				Dane płatnicze:
			</Typography>
			<InputTextField
				id={'billingFirstName'}
				title={'Imię *'}
				field={billingFirstName}
				validated={formValidated}
				onChange={billingFirstNameChangeHandler}
			/>
			<InputTextField
				id={'billingLastName'}
				title={'Nazwisko *'}
				field={billingLastName}
				validated={formValidated}
				onChange={billingLastNameChangeHandler}
				sx={{ mt: 3 }}
			/>
			<InputTextField
				id={'company'}
				title={'Nazwa firmy'}
				field={company}
				validated={formValidated}
				onChange={companyChangeHandler}
				sx={{ mt: 3 }}
			/>
			<InputTextField
				id={'nip'}
				title={'NIP'}
				field={tin}
				validated={formValidated}
				onChange={tinChangeHandler}
				sx={{ mt: 3 }}
			/>
			<InputTextField
				id={'firstAddressLine'}
				title={'Ulica, nr budynku/mieszkania *'}
				field={firstAddressLine}
				validated={formValidated}
				onChange={firstAddressLineChangeHandler}
				sx={{ mt: 3 }}
			/>
			<Grid
				item
				container
				wrap={'nowrap'}
				columnGap={3}
			>
				<InputTextField
					id={'zipCode'}
					title={'Kod Pocztowy *'}
					field={zipCode}
					validated={formValidated}
					onChange={zipCodeChangeHandler}
					sx={{ mt: 3 }}
				/>
				<InputTextField
					id={'city'}
					title={'Miasto *'}
					field={city}
					validated={formValidated}
					onChange={cityChangeHandler}
					sx={{ mt: 3 }}
				/>
			</Grid>
			{!ticketOrder && (
				<Box
					display={'flex'}
					flexDirection={'column'}
					alignItems={'flex-start'}
					gap={'4px'}
					width={'100%'}
					sx={{ mt: 2 }}
				>
					<InputLabel
						htmlFor={'message'}
						sx={{
							fontSize: '14px',
							fontWeight: '500',
							color: `${palette.primary.main}`,
						}}
					>
						Wiadomość
					</InputLabel>
					<TextField
						id={'message'}
						type='textarea'
						size='small'
						required={false}
						fullWidth
						multiline
						placeholder='Tu możesz wpisać inny adres wysyłki lub przekazać nam jakieś ważne informacje'
						rows={5}
						sx={{
							outline: '1px solid',
						}}
						value={message.value}
						onChange={messageChangeHandler}
					/>
				</Box>
			)}
		</Grid>
	);
};

export default PaymentsForm;
