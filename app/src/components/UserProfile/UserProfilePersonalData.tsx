import {Box, Grid, InputLabel, TextField, Typography, useTheme} from "@mui/material";
import {useContext, useState} from "react";
import AuthContext from "@/store/auth-context";
import MainButton from "@/ui/MainButton";
import isEmail from "validator/lib/isEmail";
import SnackbarContext from "@/store/snackbar-context";
import {sendBillingAddress, sendPersonalData} from "@/web/user-api";
import validator from "validator";
import isPostalCode = validator.isPostalCode;

type FieldType = {
    value: string | null;
    error?: string;
}

const EmptyField = {
    value: ''
}

type InputTextFieldProps = {
    id: string;
    title: string;
    field: FieldType;
    validated: boolean;
    onChange: (event: any) => void;
    sx?: any;
}
const InputTextField = ({id, title, field, validated, onChange, sx}: InputTextFieldProps) => {
    const {palette} = useTheme();
    return <Box
        display={"flex"}
        flexDirection={"column"}
        alignItems={"flex-start"}
        gap={"4px"}
        width={"100%"}
        sx={{mt: 2, ...sx}}
    >
        <InputLabel
            htmlFor={id}
            sx={{
                fontSize: "14px",
                fontWeight: "500",
                color: `${palette.primary.main}`,
            }}
        >
            {title}
        </InputLabel>
        <TextField
            id={id}
            type="text"
            size="small"
            required={true}
            sx={{
                outline: !(validated && !!field.error) ? "1px solid" : 'none',
            }}
            fullWidth
            value={field.value}
            error={validated && !!field.error}
            helperText={field.error}
            onChange={onChange}
        />
    </Box>
}

const FIRST_NAME_ERROR = 'Imię musi zawierać conajmniej dwa znaki'
const LAST_NAME_ERROR = 'Nazwisko musi zawierać conajmniej dwa znaki'
const EMAIL_ERROR = 'Niepoprawny adres email'
const COMPANY_ERROR = 'Niepoprawny nazwa firmy'
const TIN_ERROR = 'Niepoprawny nip'
const FIRST_ADDRESS_LINE_ERROR = 'Niepoprawny ulica i nr'
const ZIP_CODE_ERROR = 'Niepoprawny kod pocztowy'
const CITY_ERROR = 'Niepoprawna nazwa miasta'

const UserProfilePersonalData = () => {
    const {palette} = useTheme();
    const {setMsg} = useContext(SnackbarContext);
    const {
        firstName: initFirstName,
        lastName: initLastName,
        email: initEmail,
        token,
        setFirstName: setAuthFirstName,
        billingAddress,
        setBillingAddress
    } = useContext(AuthContext);
    const [firstFormValidated, setFirstFormValidated] = useState(false);
    const [secondFormValidated, setSecondFormValidated] = useState(false);
    const [firstName, setFirstName] = useState<FieldType>({value: initFirstName});
    const [lastName, setLastName] = useState<FieldType>({value: initLastName});
    const [email, setEmail] = useState<FieldType>({value: initEmail});
    const [company, setCompany] = useState<FieldType>({value: billingAddress.company});
    const [tin, setTin] = useState<FieldType>({value: billingAddress.tin});
    const [firstAddressLine, setFirstAddressLine] = useState<FieldType>({value: billingAddress.firstAddressLine});
    const [zipCode, setZipCode] = useState<FieldType>({value: billingAddress.zipCode});
    const [city, setCity] = useState<FieldType>({value: billingAddress.city});
    const [billingFirstName, setBillingFirstName] = useState<FieldType>({value: billingAddress.firstName});
    const [billingLastName, setBillingLastName] = useState<FieldType>({value: billingAddress.lastName});
    const firstNameChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length >= 2) {
            setFirstName({value: value})
        } else {
            setFirstName({value: value, error: FIRST_NAME_ERROR})
        }
    }

    const lastNameChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length >= 2) {
            setLastName({value: value})
        } else {
            setLastName({value: value, error: LAST_NAME_ERROR})
        }
    }

    const emailChangeHandler = (event: any) => {
        const value = event.target.value
        if (isEmail(value)) {
            setEmail({value: value})
        } else {
            setEmail({value: value, error: EMAIL_ERROR})
        }
    }

    const companyChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length >= 2) {
            setCompany({value: value})
        } else {
            setCompany({value: value, error: COMPANY_ERROR})
        }
    }

    const tinChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length === 10) {
            setTin({value: value})
        } else {
            setTin({value: value, error: TIN_ERROR})
        }
    }

    const firstAddressLineChangeHandler = (event: any) => {
        const value = event.target.value
        if (/[a-z]/i.test(value) && /\d/.test(value)) {
            setFirstAddressLine({value: value})
        } else {
            setFirstAddressLine({value: value, error: FIRST_ADDRESS_LINE_ERROR})
        }
    }

    const zipCodeChangeHandler = (event: any) => {
        const value = event.target.value
        if (isPostalCode(value, 'PL')) {
            setZipCode({value: value})
        } else {
            setZipCode({value: value, error: ZIP_CODE_ERROR})
        }
    }

    const cityChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length > 2) {
            setCity({value: value})
        } else {
            setCity({value: value, error: CITY_ERROR})
        }
    }

    const billingFirstNameChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length > 2) {
            setBillingFirstName({value: value})
        } else {
            setBillingFirstName({value: value, error: FIRST_NAME_ERROR})
        }
    }

    const billingLastNameChangeHandler = (event: any) => {
        const value = event.target.value
        if (value.trim().length > 2) {
            setBillingLastName({value: value})
        } else {
            setBillingLastName({value: value, error: LAST_NAME_ERROR})
        }
    }

    const savePersonalData = () => {
        setFirstFormValidated(true);
        if (firstName.value == '' || !!firstName.error) {
            setMsg({msg: FIRST_NAME_ERROR})
            return
        }
        if (lastName.value == '' || !!lastName.error) {
            setMsg({msg: LAST_NAME_ERROR})
            return
        }
        if (email.value == '' || !!email.error) {
            setMsg({msg: EMAIL_ERROR})
            return
        }
        sendPersonalData(
            token,
            {firstName: firstName.value, lastName: lastName.value, email: email.value},
            (error) => console.log(error)
        )
            .then(() => {
                firstName.value && setAuthFirstName(firstName.value)
                setMsg({msg: 'Dane zaktualizowane.', severity: "success"})
            })
    }

    const saveBillingAddress = () => {
        setSecondFormValidated(true);
        if (company.value !== '' && !!company.error) {
            setMsg({msg: COMPANY_ERROR})
            return
        }
        if (tin.value !== '' && !!tin.error) {
            setMsg({msg: TIN_ERROR})
            return
        }
        if (firstAddressLine.value == '' || !!firstAddressLine.error) {
            setMsg({msg: FIRST_ADDRESS_LINE_ERROR})
            return
        }
        if (zipCode.value == '' || !!zipCode.error) {
            setMsg({msg: ZIP_CODE_ERROR})
            return
        }
        if (city.value == '' || !!city.error) {
            setMsg({msg: CITY_ERROR})
            return
        }
        if (billingFirstName.value == '' || !!billingFirstName.error) {
            setMsg({msg: FIRST_NAME_ERROR})
            return
        }
        if (billingLastName.value == '' || !!billingLastName.error) {
            setMsg({msg: LAST_NAME_ERROR})
            return
        }
        sendBillingAddress(
            token,
            {
                firstName: billingFirstName.value,
                lastName: billingLastName.value,
                company: company.value,
                tin: tin.value,
                firstAddressLine: firstAddressLine.value,
                zipCode: zipCode.value,
                city: city.value
            },
            (error) => console.log(error)
        )
            .then(() => {
                if (company.value && tin.value && firstAddressLine.value && zipCode.value && city.value && billingFirstName.value && billingLastName.value) {
                    setBillingAddress({
                        firstName: billingFirstName.value,
                        lastName: billingLastName.value,
                        company: company.value,
                        tin: tin.value,
                        firstAddressLine: firstAddressLine.value,
                        zipCode: zipCode.value,
                        city: city.value
                    })
                }
                setMsg({msg: 'Dane zaktualizowane.', severity: "success"})
            })
    }

    return <>
        <Typography>Tutaj możesz zmienić swoje dane osobowe i dane płatnicze.</Typography>
        <InputTextField
            id={'firstName'}
            title={'Imię'}
            field={firstName}
            validated={firstFormValidated}
            onChange={firstNameChangeHandler}
        />
        <InputTextField
            id={'lastName'}
            title={'Nazwisko'}
            field={lastName}
            validated={firstFormValidated}
            onChange={lastNameChangeHandler}
        />
        <InputTextField
            id={'email'}
            title={'Email'}
            field={email}
            validated={firstFormValidated}
            onChange={emailChangeHandler}
            sx={{mt: 5}}
        />
        <Box
            sx={{
                mt: 5
            }}
        >
            <MainButton
                title={'Zapisz'}
                color={'white'}
                borderColor={palette.primary.main}
                backgroundColor={palette.primary.main}
                bgColorHover={palette.orange.main}
                onClick={savePersonalData}
            />
        </Box>
        <Typography mt={8}>Dane płatnicze:</Typography>
        <InputTextField
            id={'billingFirstName'}
            title={'Imię'}
            field={billingFirstName}
            validated={secondFormValidated}
            onChange={billingFirstNameChangeHandler}
        />
        <InputTextField
            id={'billingLastName'}
            title={'Nazwisko'}
            field={billingLastName}
            validated={secondFormValidated}
            onChange={billingLastNameChangeHandler}
            sx={{mt: 5}}
        />
        <InputTextField
            id={'company'}
            title={'Nazwa firmy'}
            field={company}
            validated={secondFormValidated}
            onChange={companyChangeHandler}
            sx={{mt: 5}}
        />
        <InputTextField
            id={'nip'}
            title={'NIP'}
            field={tin}
            validated={secondFormValidated}
            onChange={tinChangeHandler}
            sx={{mt: 5}}

        />
        <InputTextField
            id={'firstAddressLine'}
            title={'Ulica, nr budynku/mieszkania'}
            field={firstAddressLine}
            validated={secondFormValidated}
            onChange={firstAddressLineChangeHandler}
            sx={{mt: 5}}
        />
        <Grid
            item
            container
            wrap={'nowrap'}
            columnGap={5}
        >
            <InputTextField
                id={'zipCode'}
                title={'Kod Pocztowy'}
                field={zipCode}
                validated={secondFormValidated}
                onChange={zipCodeChangeHandler}
                sx={{mt: 5}}
            />
            <InputTextField
                id={'city'}
                title={'Miasto'}
                field={city}
                validated={secondFormValidated}
                onChange={cityChangeHandler}
                sx={{mt: 5}}
            />
        </Grid>
        <Box
            sx={{
                mt: 5,
                mb: 5
            }}
        >
            <MainButton
                title={'Zapisz'}
                color={'white'}
                borderColor={palette.primary.main}
                backgroundColor={palette.primary.main}
                bgColorHover={palette.orange.main}
                onClick={saveBillingAddress}
            />
        </Box>
    </>
}

export default UserProfilePersonalData;