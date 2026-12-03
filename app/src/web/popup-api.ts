import axios from 'axios';

export async function getPopups() {
	const url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + '/v2/popup' : '';

	const config = {
		headers: {
			'Content-type': 'application/json',
		},
	};

	try {
		return await axios.get(url, config);
	} catch (error: any) {
		console.error('Error while obtaining list of popup`s');
		console.error(error);
	}
}
