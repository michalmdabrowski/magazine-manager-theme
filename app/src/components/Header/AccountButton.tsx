import AccountIcon from '@/ui/icons/AccountIcon';
import { Box, Grid, Typography, useTheme } from '@mui/material';
import { useContext, useState } from 'react';
import AuthContext from '@/store/auth-context';
import { useRouter } from 'next/router';
import NextLink from 'next/link';
import { loginPage, profilePage, registrationPage } from '@/store/fixed-routing';

type Props = {
	isBanner: boolean;
};
const AccountButton = ({ isBanner }: Props) => {
	const { palette } = useTheme();
	const { token } = useContext(AuthContext);
	const [expand, setExpand] = useState(false);
	const router = useRouter();

	return (
		<Box
			sx={{
				display: 'flex',
				position: 'relative',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				mb: '-12px',
				mr: '-50px',
				pr: '50px',
				textDecoration: 'none',
				cursor: 'pointer',
			}}
			onClick={() => !!token && router.push(profilePage)}
			onMouseLeave={() => !token && setExpand(false)}
			onMouseEnter={() => !token && setExpand(true)}
		>
			<AccountIcon color={isBanner ? palette.primary.light : palette.primary.main} />
			<Typography
				sx={{
					fontSize: '12px',
					color: isBanner ? palette.primary.light : palette.primary.main,
				}}
			>
				{!!token ? 'Konto' : 'Zaloguj'}
			</Typography>
			<Grid
				container
				py={{ xs: '12px', lg: '24px' }}
				px={{ xs: '20px', lg: '40px' }}
				justifyContent={'center'}
				sx={{
					pointerEvents: `${!expand ? 'none' : 'auto'}`,
					display: 'flex',
					zIndex: `${!expand ? '-1' : '3'}`,
					opacity: `${!expand ? '0' : '1'}`,
					transition: `${expand ? 'all .6s ease' : 'none'}`,
					position: 'absolute',
					transform: `${!expand ? 'translateY(-50%)' : 'translateY(0)'}`,
					width: 'auto',
					minWidth: 'auto',
					height: `${!expand ? '0' : 'auto'}`,
					top: 'calc(100% - 2px)',
					right: { xs: '-20%', lg: 'auto' },
					left: { xs: 'auto', lg: '-500%', xl: '-50%' },
					backgroundColor: `${true ? 'white' : palette.primary.light}`,
					cursor: 'auto',
				}}
			>
				<Box
					component={NextLink}
					onClick={() => localStorage.setItem('LOGIN_TAG', 'login_page')}
					href={loginPage}
					sx={{
						textDecoration: 'none',
						padding: '10px 80px',
						backgroundColor: palette.orange.main,
						color: palette.primary.light,
						whiteSpace: 'nowrap',
					}}
				>
					Zaloguj się
				</Box>
				<Typography
					sx={{
						fontSize: '12px',
						width: '100%',
						textAlign: 'center',
						color: palette.primary.main,
						my: '10px',
					}}
				>
					Jesteś nowym klientem?
				</Typography>
				<Box
					component={NextLink}
					href={registrationPage}
					sx={{
						color: palette.primary.main,
						width: '100%',
						textAlign: 'center',
						fontSize: '16px',
					}}
				>
					Zarejestruj się
				</Box>
			</Grid>
		</Box>
	);
};

export default AccountButton;
