// @ts-ignore
import parse from 'html-react-parser';

export const getMsgWoocommerce = (msg: any) => {
	return parse(msg);
};
