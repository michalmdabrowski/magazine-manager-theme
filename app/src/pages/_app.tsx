import type { AppProps } from 'next/app';
import Layout from '@/layout/Layout';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../styles/theme';
import { SnackbarContextProvider } from '@/store/snackbar-context';
import { AuthContextProvider } from '@/store/auth-context';
import { StoreContextProvider } from '@/store/store-context';
import { PopupContextProvider } from '@/store/popup-context';

export default function MyApp({ Component, pageProps }: AppProps) {
	return (
		<ThemeProvider theme={theme}>
			<SnackbarContextProvider>
				<AuthContextProvider>
					<StoreContextProvider>
						<PopupContextProvider>
							<CssBaseline />
							<Layout>
								<Component {...pageProps} />
							</Layout>
						</PopupContextProvider>
					</StoreContextProvider>
				</AuthContextProvider>
			</SnackbarContextProvider>
		</ThemeProvider>
	);
}
