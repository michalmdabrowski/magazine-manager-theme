import { FC, useContext, useEffect, useState } from 'react';
// @ts-ignore
import { GoogleTagManager } from '@next/third-parties/google';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Menu from '@/model/Menu';
import Settings from '@/model/Settings';
import { Alert, Snackbar } from '@mui/material';
import SnackbarContext from '@/store/snackbar-context';
// @ts-ignore
import MenuData from '../data/menu.json';
// @ts-ignore
import SettingsData from '../data/settings.json';
import Popup from '@/components/Popup';
import { FacebookPixel } from './FacebookPixel';

type Props = {
	children: any;
};

const Layout: FC<Props> = ({ children }: Props) => {
	const isProd = process.env.NEXT_PUBLIC_APP_ENV && process.env.NEXT_PUBLIC_APP_ENV === 'prod';
	const gtmId = process.env.NEXT_PUBLIC_APP_GTM ? process.env.NEXT_PUBLIC_APP_GTM : '';
	const menu = Menu.fromApiResponse(MenuData);
	const settingsData = Settings.fromApiResponse(SettingsData);
	const { msg, setMsg, severity } = useContext(SnackbarContext);

	return (
		<>
			<FacebookPixel />
			<Header menu={menu} />
			{children}
			<Footer footer={settingsData} />
			<Snackbar
				anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
				open={msg != ''}
				onClose={() => setMsg({ msg: '' })}
				sx={{
					zIndex: 10000,
					fontSize: '50px',
				}}
			>
				<Alert
					severity={severity}
					sx={{
						fontSize: { xs: '3vw', md: '1.5vw' },
						fontWeight: 600,
						'& svg': {
							width: { xs: '4.5vw', md: '2.5vw' },
							height: { xs: '4.5vw', md: '2.5vw' },
						},
					}}
				>
					{msg}
				</Alert>
			</Snackbar>
			<Popup />
			{isProd && gtmId && <GoogleTagManager gtmId={gtmId} />}
		</>
	);
};

export default Layout;
