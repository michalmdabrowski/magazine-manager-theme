import {Box, Grid, InputLabel, TextField, Typography, useTheme} from "@mui/material";
import {useContext, useState} from "react";
import AuthContext from "@/store/auth-context";
import MainButton from "@/ui/MainButton";
import isEmail from "validator/lib/isEmail";
import SnackbarContext from "@/store/snackbar-context";
import {sendBillingAddress, sendPassword, sendPersonalData} from "@/web/user-api";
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
            type="password"
            size="small"
            required={true}
            sx={{
                outline: !(validated && !!field.error) ? "1px solid" : 'none',
            }}
            fullWidth
            value={field.value}
            error={validated && !!field.error}
            helperText={validated && field.error}
            onChange={onChange}
        />
    </Box>
}

const PASSWORD_ERROR = 'Hasło powinno składać się z conjamniej 5 liter,cyfr oraz znaku specjalnego'
const CONFIRMED_PASSWORD_ERROR = 'Hasła nie są identyczne'

const UserProfilePasswordPanel = () => {
    const {palette} = useTheme();
    const {setMsg} = useContext(SnackbarContext);
    const {token} = useContext(AuthContext);
    const [formValidated, setFormValidated] = useState(false);
    const [newPassword, setNewPassword] = useState<FieldType>({...EmptyField, error: PASSWORD_ERROR});
    const [confirmedPassword, setConfirmedPassword] = useState<FieldType>({...EmptyField, error: CONFIRMED_PASSWORD_ERROR});

    const validatePassword = (pass: string) => {
        return /(?=.*[!@#$%^&*?])/.test(pass) && pass.length >= 5 || /\d/.test(pass) || /\D/.test(pass)
    }
    const newPasswordChangeHandler = (event: any) => {
        const value = event.target.value
        if (validatePassword(value)) {
            setNewPassword({value: value})
        } else {
            setNewPassword({value: value, error: PASSWORD_ERROR})
        }
    }

    const confirmedPasswordChangeHandler = (event: any) => {
        const value = event.target.value
        if (validatePassword(value)) {
            setConfirmedPassword({value: value})
        } else {
            setConfirmedPassword({value: value, error: PASSWORD_ERROR})
        }
    }

    const savePassword = () => {
        setFormValidated(true);
        if (newPassword.value == '' || !!newPassword.error) {
            setMsg({msg: PASSWORD_ERROR})
            return
        }
        if (confirmedPassword.value == '' || !!confirmedPassword.error) {
            setMsg({msg: PASSWORD_ERROR})
            return
        }
        if (confirmedPassword.value != newPassword.value) {
            setMsg({msg: CONFIRMED_PASSWORD_ERROR})
            return
        }
        sendPassword(
            token,
            {password: newPassword.value},
            (error) => console.log(error)
        )
            .then(() => {
                setMsg({msg: 'Dane zaktualizowane.', severity: "success"})
            })
    }

    return <>
        <Typography>Zmiana hasła nie ma wpływu na wylogowanie z innych urządzeń, na których jesteś aktualnie zalogowany/a.
        </Typography>
        <InputTextField
            id={'newPassword'}
            title={'Nowe hasło'}
            field={newPassword}
            validated={formValidated}
            onChange={newPasswordChangeHandler}
            sx={{mt: 5}}
        />
        <InputTextField
            id={'confirmedPassword'}
            title={'Powtórz nowe hasło'}
            field={confirmedPassword}
            validated={formValidated}
            onChange={confirmedPasswordChangeHandler}
            sx={{mt: 5}}
        />
        <Box
            sx={{
                mt: 5,
                mb: 5
            }}
        >
            <MainButton
                title={'Zatwierdź zmianę'}
                color={'white'}
                borderColor={palette.primary.main}
                backgroundColor={palette.primary.main}
                bgColorHover={palette.orange.main}
                onClick={savePassword}
            />
        </Box>
    </>
}

export default UserProfilePasswordPanel;