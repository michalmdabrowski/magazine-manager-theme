import {Box, Collapse, Grid, IconButton, InputLabel, TextField, Typography, useTheme} from "@mui/material"
import React, {ChangeEventHandler, useState} from "react";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import {EXTRA_TICKETS_INIT} from "@/blocks/BuyTicketForm";
import isEmail from "validator/lib/isEmail";

export const emptyFieldCheck = (value: string) => {
        return value.length > 2;
}

export const emailCheck = (value: string) => {
    return isEmail(value);
}

export const phoneCheck = (value: string) => {
    return value.length >= 9;
}

type Props = {
    index: number;
    ticket: typeof EXTRA_TICKETS_INIT;
    validated: boolean;
    valueChangeHandler: (index: number, value: string, field: keyof typeof EXTRA_TICKETS_INIT) => void
}

type InputFieldProps = {
    id: string;
    title: string;
    value: any;
    validated: boolean;
    handler: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;

}
const InputField = ({id, title, value, validated, handler}: InputFieldProps) => {
    const {palette} = useTheme();

    const checkField = (value: string): boolean => {
        switch(title) {
            case 'Imię':return emptyFieldCheck(value);
            case 'Nazwisko':return emptyFieldCheck(value);
            case 'Stanowisko': return emptyFieldCheck(value);
            case 'Email': return emailCheck(value);
            case 'Telefon': return phoneCheck(value);
            default: return true;
        }
    }

    return <>
        <InputLabel
            htmlFor={id}
            sx={{
                fontSize: "14px",
                fontWeight: "500",
                mt: '10px',
                color: `${palette.primary.main}`,
            }}
        >
            {title}
        </InputLabel>
        <TextField
            id={id}
            size="small"
            required
            sx={{
                outline: validated && !checkField(value) ? "1px solid red" : '1px solid',
                mb: '5px',
                mt: '-1px'
            }}
            fullWidth
            value={value}
            onChange={handler}
        />
    </>
}

const ExtraTicket = ({index, ticket, validated, valueChangeHandler}: Props) => {
    const {palette} = useTheme();
    const [show, setShow] = useState(false);

    return <Box
        sx={{
            borderBottom: `1px solid ${palette.customColors.grey}`,
            width: '100%',
            pb: show ? '30px' : '10px'
        }}
    >
        <Grid
            item
            container
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{
            }}
        >
            <Typography>Dodatkowy bilet {index + 1}</Typography>
            <IconButton
                onClick={() => setShow((prev) => !prev)}
            >
                {show ? <KeyboardArrowUpIcon/> : <KeyboardArrowDownIcon/>}
            </IconButton>
        </Grid>
        <Collapse
            in={show}
            sx={{
                pl: '5%'
            }}
        >
            <InputField
                id={'imie-' + index}
                title={'Imię'}
                validated={validated}
                value={ticket.firstName}
                handler={(e) => valueChangeHandler(index, e.target.value, 'firstName')}
            />
            <InputField
                id={'nazwisko-' + index}
                title={'Nazwisko'}
                validated={validated}
                value={ticket.lastName}
                handler={(e) => valueChangeHandler(index, e.target.value, 'lastName')}
            />
            <InputField
                id={'email-' + index}
                title={'Email'}
                validated={validated}
                value={ticket.email}
                handler={(e) => valueChangeHandler(index, e.target.value, 'email')}
            />
            <InputField
                id={'phone-' + index}
                title={'Telefon'}
                validated={validated}
                value={ticket.phone}
                handler={(e) => valueChangeHandler(index, e.target.value, 'phone')}
            />
            <InputField
                id={'position-' + index}
                title={'Stanowisko'}
                validated={validated}
                value={ticket.position}
                handler={(e) => valueChangeHandler(index, e.target.value, 'position')}
            />
        </Collapse>
    </Box>
}

export default ExtraTicket;