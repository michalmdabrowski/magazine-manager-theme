import axios from 'axios';

export const getRequestApi = async (path: string, onError?: (error: any) => void) => {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + path : '';
	let data = [] as any[];
	const config = {
		headers: {
			// "Accept-Content": "application/json"
		},
	};
	try {
		const response = await axios.get(url, config);
		if (response.status == 200) {
			data = response.data;
		} else {
			onError && onError(response);
		}
	} catch (error: any) {
		console.error(error.response ? error.response : error);
		onError && onError(error.response ? error.response : 'Błąd serwera!');
	}
	return data;
};
