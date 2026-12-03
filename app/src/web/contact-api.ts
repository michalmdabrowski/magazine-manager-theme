import axios from 'axios';

export const sendMail = async (data: {}, onError: (error: string) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL
		? process.env.NEXT_PUBLIC_API_URL + '/ex/mail'
		: '';

	const config = {
		headers: {
			'Content-type': 'application/json',
		},
	};

	try {
		await axios.post(url, data, config);
	} catch (error: any) {
		onError &&
			onError(
				'Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.'
			);
	}
};

export const newsletterSignup = async (
	data: {},
	onError: (error: string) => void
) => {
	const url = process.env.NEXT_PUBLIC_API_URL
		? process.env.NEXT_PUBLIC_API_URL + '/ex/newsletter'
		: '';

	const config = {
		headers: {
			'Content-type': 'application/json',
		},
	};

	try {
		await axios.post(url, data, config);
	} catch (error: any) {
		onError &&
			onError(
				'Nastąpił błąd przy wysyłaniu formularza! Spróbuj ponownie później.'
			);
	}
};
