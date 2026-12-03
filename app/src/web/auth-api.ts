import axios from "axios";

export const sendLoginRequest = async (login: string, password: string, onError?: (error: string) => void) => {
    const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/jwt-auth/v1/token" : "";

    const formData = new FormData();
    formData.append("username", login);
    formData.append("password", password);

    const config = {
        headers: {
        }
    }
    try {
        const response = await axios.post(url, formData, config)
        if (response.status != 200) {
            onError && onError("Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.");
        }
        return response.data.data;
    } catch(error: any) {
        console.error(error.response? error.response : error);
        if (error.response.status === 403) {
            onError && onError("Nieprawidłowy użytkownik lub hasło");
        } else {
            onError && onError("Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.");
        }
    }
    return null;
}

export const sendResetPassword = async (email: string, onError?: (error: string) => void) => {
    const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/ex/account/password/reset" : "";

    const formData = new FormData();
    formData.append("email", email);

    const config = {
        headers: {
        }
    }
    try {
        const response = await axios.post(url, formData, config)
        if (response.status != 200) {
            console.error(response);

        }
        return response.data;
    } catch(error: any) {
        console.error(error.response? error.response : error);
    }
    return null;
}

export const sendNewPassword = async (key: string | string[] | undefined, login: string | string[] | undefined, password: string, onError?: (error: string) => void) => {
    const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/ex/reset-password" : "";

    const data = JSON.stringify({key, login, password});

    const config = {
        headers: {
            'Content-Type': 'application/json',
        }
    }
    try {
        const response = await axios.post(url, data, config)
        if (response.status != 200) {
            console.error(response);
        }
        return response.data;
    } catch(error: any) {
        console.error(error.response? error.response : error);
    }
    return null;
}

export const registerNewUser = async (formInfo: {name: string, lastname: string, email: string, password: string, acceptRegulations: boolean, newsletter: boolean}, onError?: (error: string) => void) => {
    const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/ex/register/user" : "";

    const data = JSON.stringify(formInfo);

    const config = {
        headers: {
            'Content-Type': 'application/json',
        }
    }
    try {
        const response = await axios.post(url, data, config)
        if (response.status != 200) {
            console.error(response);
        }
        return response.data;
    } catch(error: any) {
        console.error(error.response? error.response : error);
    }
    return null;
}

export const checkRegisterValidToken = async (token: string | string[] | undefined, onError?: (error: string) => void) => {
    const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + `/ex/valid/verify?token=${token}` : "";

    const data = JSON.stringify({token});

    const config = {
        headers: {
            'Content-Type': 'application/json',
        }
    }
    try {
        const response = await axios.post(url, data, config)
        if (response.status != 200) {
            console.error(response);
        }
        return response.data;
    } catch(error: any) {
        console.error(error.response? error.response : error);
    }
    return null;
}

export const refreshToken= async (token: string | null, onError?: (error: string) => void) => {
    const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/jwt-auth/v1/token/refresh" : "";

    try {
        const response = await axios.post(url)
        if (response.status != 200) {
            onError && onError("Nastąpił błąd przy odświeżaniu danych. Zaloguj się ponownie.");
        }
        return response.data;
    } catch(error: any) {
        console.error(error.response? error.response : error);
        if (error.response.status === 403) {
            onError && onError("Nieprawidłowy token");
        } else {
            onError && onError("Nastąpił błąd przy odświeżaniu danych.");
        }
    }
    return null;
}
