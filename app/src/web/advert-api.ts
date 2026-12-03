import axios from "axios";

export async function countClick(id: string) {
    const url = process.env.NEXT_PUBLIC_API_URL
        ? process.env.NEXT_PUBLIC_API_URL + '/v2/adverts/click'
        : '';

    const config = {
        params: {
            id
        },
        headers: {
            'Content-type': 'application/json',
        },
    };

    try {
        await axios.get(url, config);
    } catch (error: any) {
        console.error('Error while counting clicks for advert: ' + id)
        console.error(error)
    }
}

export async function countDisplay(id: string) {
    const url = process.env.NEXT_PUBLIC_API_URL
        ? process.env.NEXT_PUBLIC_API_URL + '/v2/adverts/display'
        : '';

    const config = {
        params: {
            id
        },
        headers: {
            'Content-type': 'application/json',
        },
    };

    try {
        await axios.get(url, config);
    } catch (error: any) {
        console.error('Error while counting displays for advert: ' + id)
        console.error(error)
    }
}