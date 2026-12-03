import { MONTSERRAT, PERMANENT_MARKER } from '@/styles/theme';
import { red } from '@mui/material/colors';

export const logisticTheme = {
	breakpoints: {
		values: {
			xs: 0,
			sm: 600,
			md: 900,
			lg: 1200,
			xl: 1536,
		},
	},
	palette: {
		background: {
			default: '#FAFAFA',
		},
		primary: {
			main: '#1d1d1b',
			light: '#FAFAFA',
		},
		secondary: {
			main: '#F58232',
			light: '#F5823210',
		},
		customColors: {
			main: '#F5F5F5',
			dark: '#5E5E59',
			grey: '#c2c2c2',
			greyMedium: '#9a9a9a',
		},
		orange: {
			main: '#F58232',
			light: 'rgba(245, 130, 50, 0.1)',
		},
		error: {
			main: red.A400,
		},
	},
	typography: {
		fontSize: 16,
		fontFamily: [MONTSERRAT.className, PERMANENT_MARKER].join(' '),
		body1: {
			fontSize: '18px',
			fontWeight: 400,
			fontFamily: MONTSERRAT.style.fontFamily,
			'@media (max-width: 900px)': {
				fontSize: '14px',
			},
		},
		body2: {
			fontSize: '16px',
			fontWeight: 400,
			fontFamily: MONTSERRAT.style.fontFamily,
		},
		h1: {
			fontSize: '36px',
			fontWeight: 500,
			fontFamily: MONTSERRAT.style.fontFamily,
			textTransform: 'uppercase',
		},
		h2: {
			fontSize: '36px',
			textAlign: 'left',
			fontWeight: '500',
			textTransform: 'uppercase',
			fontFamily: MONTSERRAT.style.fontFamily,
		},
		h3: {
			fontSize: '30px',
			fontWeight: 600,
			textTransform: 'uppercase',
		},
		h4: {
			fontSize: '20px',
			textAlign: 'left',
			fontWeight: '500',
			textTransform: 'uppercase',
			fontFamily: MONTSERRAT.style.fontFamily,
		},
		h5: {
			fontSize: '18px',
			fontWeight: 600,
			fontFamily: MONTSERRAT.style.fontFamily,
		},
		h6: {
			fontSize: '14px',
			fontWeight: 500,
			textAlign: 'left',
			textTransform: 'uppercase',
			fontFamily: MONTSERRAT.style.fontFamily,
		},
		subtitle1: {
			fontSize: '18px',
			fontWeight: '500',
			fontFamily: MONTSERRAT.style.fontFamily,
		},
		subtitle2: {
			fontSize: '16px',
			fontWeight: '400',
			textAlign: 'right',
			fontFamily: MONTSERRAT.style.fontFamily,
		},
	},
	shape: {
		borderRadius: 0,
	},
};

export const LOGISTIC_ARTICLES_CATEGORIES = {
	wszystko: {
		label: 'WSZYSTKO',
		color: '#1d1d1b',
	},
	zarzadzanie: {
		label: 'Zarządzanie',
		color: '#3e86ce',
	},
	'supply-chain': {
		label: 'Supply chain',
		color: '#fbc02d',
	},
	magazyn: {
		label: 'Magazyn',
		color: '#609691',
	},
	'transport-i-spedycja': {
		label: 'Transport i spedycja',
		color: '#f47b2f',
	},
	'inteligentne-technolgie': {
		label: 'Inteligentne technologie',
		color: '#925285',
	},
	'prawo-i-finanse': {
		label: 'Prawo i finanse',
		color: '#4caf50',
	},
};
