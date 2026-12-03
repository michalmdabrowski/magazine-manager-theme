import WooCommerceRestApi from '@woocommerce/woocommerce-rest-api';
import * as process from 'process';

export const createOrder = async (orderData: any, onError?: (error: string) => void) => {
	const api = new WooCommerceRestApi({
		url: process.env.NEXT_PUBLIC_API_CMS ? process.env.NEXT_PUBLIC_API_CMS : '',
		consumerKey: process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY ? process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY : '',
		consumerSecret: process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			? process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			: '',
		version: 'wc/v3',
		axiosConfig: {
			headers: {
				Accept: '*/*',
			},
			data: orderData,
		},
	});

	try {
		const response = await api.post('orders', orderData);
		return response.data;
	} catch (error: any) {
		console.error('Error creating order:', error);
		return error.response;
	}
};

export const updatedOrder = async (
	status: any,
	orderId: any,
	coupons?: any,
	dataOrder?: any,
	onError?: (error: string) => void,
) => {
	let data;

	if (dataOrder) {
		const { shipping, billing, payment_method, payment_method_title } = dataOrder;
		const tinOrder = dataOrder.meta_data.filter((item: { key: string }) => item.key === 'tin');
		const tinOrderNumber = dataOrder.meta_data.filter((item: { key: string }) => item.key === '_billing_vat_number');

		tinOrderNumber.value = tinOrder.value;
		data = {
			status: status,
			payment_method: payment_method,
			payment_method_title: payment_method_title,
			shipping: { ...shipping },
			billing: { ...billing },
			meta_data: [...tinOrder, ...tinOrderNumber],
		};
	} else {
		data = {
			status: status,
			coupon_lines: [...coupons],
		};
	}

	const api = new WooCommerceRestApi({
		url: process.env.NEXT_PUBLIC_API_CMS ? process.env.NEXT_PUBLIC_API_CMS : '',
		consumerKey: process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY ? process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY : '',
		consumerSecret: process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			? process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			: '',
		version: 'wc/v3',
		axiosConfig: {
			headers: {
				Accept: '*/*',
			},
			data,
		},
	});

	try {
		const response = await api.put(`orders/${orderId}`, data);
		return response.data;
	} catch (error: any) {
		console.error('Error creating order:', error);
		return error.response;
	}
};

export const getOrder = async (orderId: any, onError?: (error: string) => void) => {
	const api = new WooCommerceRestApi({
		url: process.env.NEXT_PUBLIC_API_CMS ? process.env.NEXT_PUBLIC_API_CMS : '',
		consumerKey: process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY ? process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY : '',
		consumerSecret: process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			? process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			: '',
		version: 'wc/v3',
		axiosConfig: {
			headers: {
				Accept: '*/*',
			},
			data: orderId,
		},
	});

	try {
		const response = await api.get(`orders/${orderId}`);
		return response.data;
	} catch (error) {
		console.error('Error creating order:', error);
		return null;
	}
};

export const getCoupon = async (couponCode: any, onError?: (error: string) => void) => {
	const data = {
		code: couponCode,
	};

	const api = new WooCommerceRestApi({
		url: process.env.NEXT_PUBLIC_API_CMS ? process.env.NEXT_PUBLIC_API_CMS : '',
		consumerKey: process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY ? process.env.NEXT_PUBLIC_API_COMMERCE_CLIENT_KEY : '',
		consumerSecret: process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			? process.env.NEXT_PUBLIC_API_COMMERCE_PRIVATE_KEY
			: '',
		version: 'wc/v3',
		axiosConfig: {
			headers: {
				Accept: '*/*',
			},
			data,
		},
	});

	try {
		const response = await api.get(`coupons`, data);
		return response.data;
	} catch (error) {
		console.error('Error getting coupon:', error);
		return null;
	}
};
