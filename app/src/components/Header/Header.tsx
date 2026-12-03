import NextLink from 'next/link';
import { Button, styled, useMediaQuery, useTheme } from '@mui/material';
import FullHeader from '@/components/Header/FullHeader';
import MinHeader from '@/components/Header/MinHeader';
import { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import AuthContext from '@/store/auth-context';
import StickyHeader from '@/components/Header/StickyHeader';
import { loginPage, profilePage } from '@/store/fixed-routing';

type Props = {
	menu: any;
};

const StyledButton = styled(Button)(({ theme }) => ({
	borderRadius: '40px',
	fontWeight: 500,
	fontSize: '16px',
	fontFamily: 'inherit',
	textTransform: 'none',
	whiteSpace: 'nowrap',
	transition: 'all .4s ease',
	padding: 0,

	'& div': {
		display: 'flex',
		gap: '8px',
		alignItems: 'center',
		borderRadius: '40px',
		textTransform: 'none',
		lineHeight: '20px',
		textDecoration: 'none',
		color: 'inherit',
		[theme.breakpoints.down('lg')]: {
			padding: '10px 15px',
		},
		[theme.breakpoints.up('lg')]: {
			padding: '16px 24px',
		},

		'& span': {
			height: '.5px',
			transition: 'all .4s ease',
			[theme.breakpoints.down('lg')]: {
				width: '20px',
			},
			[theme.breakpoints.up('lg')]: {
				width: '40px',
			},
		},
	},
}));

export const SubscribeButton = ({ isBanner, link, onClick }: any) => {
	const { palette } = useTheme();
	const [dark, setDark] = useState(true);
	const router = useRouter();

	useEffect(() => {
		setDark(isBanner);
	}, [isBanner]);

	const handleClick = () => {
		onClick && onClick();
		router.push(link.url);
	};

	return (
		<StyledButton
			disableRipple
			onClick={() => handleClick()}
			sx={{
				color: dark ? palette.primary.main : palette.primary.light,
				backgroundColor: dark ? palette.primary.light : palette.primary.main,

				'&:hover': {
					color: dark ? palette.secondary.main : palette.primary.light,
					backgroundColor: dark ? palette.primary.light : palette.secondary.main,

					'& span': {
						backgroundColor: dark ? palette.secondary.main : palette.primary.light,
					},
				},
				'& span': {
					backgroundColor: dark ? palette.primary.main : palette.primary.light,
				},
			}}
		>
			<div>
				<span></span>
				{link.title}
			</div>
		</StyledButton>
	);
};

const Header = ({ menu }: Props) => {
	const router = useRouter();
	const matches = useMediaQuery('(min-width: 1300px)');
	const [isBanner, setIsBanner] = useState(false);
	const { token, isLoggedIn } = useContext(AuthContext);
	const [profileUrl, setProfileUrl] = useState(loginPage);

	useEffect(() => {
		const banner = document.getElementById('banner');
		const video = document.getElementById('background-video');
		// @ts-ignore
		setIsBanner(!!banner && video?.readyState >= 2);
	}, [router.pathname]);

	useEffect(() => {
		setProfileUrl(isLoggedIn() ? profilePage : loginPage);
	}, [token]);

	return (
		<>
			{matches ? (
				<FullHeader
					menu={menu}
					isBanner={isBanner}
				/>
			) : (
				<MinHeader
					menu={menu}
					isBanner={isBanner}
				/>
			)}
			<StickyHeader
				menu={menu}
				profileUrl={profileUrl}
			/>
		</>
	);
};

export default Header;
