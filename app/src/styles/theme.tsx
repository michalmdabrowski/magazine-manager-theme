import { createTheme } from '@mui/material/styles';
import { Palette as MuiPallete, PaletteOptions as MuiPaletteOptions } from '@mui/material/styles/createPalette';
import { Montserrat, Permanent_Marker } from '@next/font/google';
import { LOGISTIC_ARTICLES_CATEGORIES, logisticTheme } from '@/styles/logisticTheme';
import { TRANSPORT_ARTICLES_CATEGORIES, transportTheme } from '@/styles/transportTheme';
import { PRODUCTION_ARTICLES_CATEGORIES, productionTheme } from '@/styles/productionTheme';
import { SMART_ARTICLES_CATEGORIES, smartTheme } from '@/styles/smartTheme';

declare module '@mui/material/styles/createPalette' {
	// @ts-ignore
	interface Palette extends MuiPallete {
		customColors: {
			main: string;
			dark: string;
			grey: string;
			greyMedium: string;
		};
		orange: { main: string; light: string };
	}

	// @ts-ignore
	interface PaletteOptions extends MuiPaletteOptions {
		customColors?: {
			main: string;
			dark: string;
			grey: string;
			greyMedium: string;
		};
		orange?: { main: string; light: string };
	}
}

export const PERMANENT_MARKER = Permanent_Marker({
	weight: '400',
	subsets: ['latin'],
	adjustFontFallback: false,
	display: 'swap',
});
export const MONTSERRAT = Montserrat({
	adjustFontFallback: false,
	subsets: ['latin', 'latin-ext'],
	display: 'swap',
});

const getAppSettings = (): any => {
	const app = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';
	switch (app.toLowerCase()) {
		case 'logistic manager':
			return { theme: logisticTheme, articles: LOGISTIC_ARTICLES_CATEGORIES, magazineFree: false };
		case 'transport manager':
			return { theme: transportTheme, articles: TRANSPORT_ARTICLES_CATEGORIES, magazineFree: false };
		case 'production manager':
			return { theme: productionTheme, articles: PRODUCTION_ARTICLES_CATEGORIES, magazineFree: false };
		case 'smart business':
			return { theme: smartTheme, articles: SMART_ARTICLES_CATEGORIES, magazineFree: false };
		default:
			return { theme: logisticTheme, articles: LOGISTIC_ARTICLES_CATEGORIES };
	}
};

export const APP_SETTINGS = getAppSettings();

const theme = createTheme(APP_SETTINGS.theme);

export const ARTICLES_CATEGORIES = APP_SETTINGS.articles;

export default theme;
