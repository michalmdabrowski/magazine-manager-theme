import axios from 'axios';

export const sendPersonalData = async (token: string | null, data: any, onError: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/ex/user' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		const response = await axios.put(url, data, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
};

export const sendBillingAddress = async (token: string | null, data: any, onError: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/ex/user/billing-address' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		const response = await axios.put(url, data, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
};

export const sendPassword = async (token: string | null, data: any, onError: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/ex/user/password-reset' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		const response = await axios.put(url, data, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
};

export const fetchUserOrders = async (token: string | null, onError?: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/v2/user/orders' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		return await axios.get(url, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
	return null;
};

export const fetchUserInvoices = async (token: string | null, onError?: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/ex/user/invoices' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		return await axios.get(url, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
	return null;
};

export const checkUserCode = async (token: string | null, data: any, onError?: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/ex/user/check/code' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		return await axios.post(url, data, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
	return null;
};

export const activateUserSubscription = async (token: string | null, data: any, onError?: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/ex/user/activate/subscription' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
			Authorization: 'Bearer ' + token,
		},
	};

	try {
		return await axios.post(url, data, config);
	} catch (error: any) {
		onError && onError('Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.');
	}
	return null;
};
