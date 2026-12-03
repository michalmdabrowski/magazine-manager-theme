import { ReactNode, useContext, useState } from 'react';
import { Grid, Typography, useTheme } from '@mui/material';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import ListIcon from '@/ui/icons/ListIcon';
import { useRouter } from 'next/router';
import SettingsIcon from '@/ui/icons/SettingsIcon';
import PadlockIcon from '@/ui/icons/PadlockIcon';
import CartIcon from '@/ui/icons/CartIcon';
import StarIcon from '@/ui/icons/StarIcon';
import LogOutIcon from '@/ui/icons/LogOutIcon';
import AuthContext from '@/store/auth-context';
import UserProfilePersonalData from '@/components/UserProfile/UserProfilePersonalData';
import UserProfilePasswordPanel from '@/components/UserProfile/UserProfilePasswordPanel';
import UserProfileMaterials from '@/components/UserProfile/UserProfileMaterials';
import UserProfileOrders from '@/components/UserProfile/UserProfileOrders';
import UserProfileInvoices from '@/components/UserProfile/UserProfileInvoices';
import DocumentIcon from '@/ui/icons/DocumentIcon';
import WebIcon from '@/ui/icons/WebIcon';
import UserProfileCode from '@/components/UserProfile/UserProfileCode';

type TabButtonProps = {
	sx?: any;
	arrow?: boolean;
	active: boolean;
	icon: ReactNode;
	title: string;
	onClick: () => void;
};
const TabButton = ({ sx, active, onClick, icon, title, arrow = false }: TabButtonProps) => {
	const { palette } = useTheme();

	const commonStyle = {
		border: 'none',
		cursor: 'pointer',
		padding: '12px 20px 12px 20px',
		...sx,
	};
	const activeStyle = {
		...commonStyle,
		backgroundColor: palette.orange.main,
		color: 'white',
		'& svg path': {
			fill: 'white',
		},
	};

	const inactiveStyle = {
		...commonStyle,
		backgroundColor: 'transparent',
		':hover': activeStyle,
		'& svg path': {
			fill: palette.primary.main,
		},
	};

	return (
		<Grid
			item
			container
			xs={12}
			md={10}
			xl={8}
			alignItems={'center'}
			component={'button'}
			onClick={onClick}
			sx={active ? activeStyle : inactiveStyle}
		>
			{icon}
			<Typography
				sx={{
					fontWeight: 600,
					marginLeft: '12px',
				}}
			>
				{title.toUpperCase()}
			</Typography>
			{arrow && (
				<Grid
					item
					alignItems={'center'}
					ml={'auto'}
				>
					<ArrowRight />
				</Grid>
			)}
		</Grid>
	);
};

const UserProfileTabs = () => {
	const { logout } = useContext(AuthContext);
	const router = useRouter();
	const [index, setIndex] = useState(0);

	const tabs = [
		<UserProfilePersonalData key={'personal-data'} />,
		<UserProfilePasswordPanel key={'password-change'} />,
		<UserProfileOrders key={'user-orders'} />,
		<UserProfileInvoices key={'user-invoices'} />,
		<UserProfileMaterials key={'user-materials'} />,
		<UserProfileCode key={'user-code'} />,
	];

	return (
		<Grid
			item
			container
		>
			<Grid
				item
				container
				flexDirection={'column'}
				xs={12}
				md={6}
				sx={{ mt: { xs: 2, md: 7 }, height: '100%' }}
			>
				<TabButton
					icon={<ListIcon />}
					active={false}
					title={'Moje wydania'}
					onClick={() => router.push('/o-czasopismie/wszystkie-wydania')}
				/>
				<TabButton
					icon={<SettingsIcon />}
					active={index === 0}
					title={'Dane osobowe'}
					onClick={() => setIndex(0)}
					sx={{ mt: { xs: 0, md: 5 } }}
					arrow
				/>
				<TabButton
					icon={<PadlockIcon />}
					active={index === 1}
					title={'Zmiana hasła'}
					onClick={() => setIndex(1)}
					arrow
				/>
				<TabButton
					icon={<CartIcon />}
					active={index === 2}
					title={'Historia zakupów'}
					onClick={() => setIndex(2)}
					sx={{ mt: { xs: 0, md: 5 } }}
					arrow
				/>
				<TabButton
					icon={<DocumentIcon />}
					active={index === 3}
					title={'Faktury'}
					onClick={() => setIndex(3)}
					arrow
				/>
				<TabButton
					icon={<StarIcon />}
					active={index === 4}
					title={'Dodatkowe materiały'}
					onClick={() => setIndex(4)}
					sx={{ mt: { xs: 0, md: 5 } }}
					arrow
				/>
				<TabButton
					icon={<WebIcon />}
					active={index === 5}
					title={'Aktywacja prenumeraty'}
					onClick={() => setIndex(5)}
					arrow
				/>
				<TabButton
					icon={<LogOutIcon />}
					active={false}
					title={'Wyloguj się'}
					onClick={logout}
					sx={{ my: { xs: 0, md: 9 } }}
				/>
			</Grid>
			<Grid
				item
				container
				flexDirection={'column'}
				xs={12}
				md={6}
				sx={{ mt: { xs: 2, md: 7 }, height: '100%' }}
			>
				{tabs[index]}
			</Grid>
		</Grid>
	);
};

export default UserProfileTabs;
