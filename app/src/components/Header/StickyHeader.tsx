import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useEffect, useState } from 'react';
import FullHeader from '@/components/Header/FullHeader';
import MinHeader from '@/components/Header/MinHeader';

type Props = {
	menu: any;
	profileUrl: string;
};
const StickyHeader = ({ menu, profileUrl }: Props) => {
	const theme = useTheme();
	const [show, setShow] = useState(false);
	const matches = useMediaQuery('(min-width: 1300px)');

	useEffect(() => {
		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	const handleScroll = () => {
		if (typeof window !== 'undefined') {
			if (window.pageYOffset > 100) {
				setShow(true);
			} else {
				setShow(false);
			}
		}
	};

	return (
		<Box
			sx={{
				position: 'fixed',
				top: show ? 0 : '-100px',
				left: 0,
				width: '100vw',
				zIndex: 5000,
				transition: 'all .5s',
			}}
		>
			{matches ? (
				<FullHeader
					menu={menu}
					isBanner={false}
					min
				/>
			) : (
				<MinHeader
					menu={menu}
					isBanner={false}
				/>
			)}
		</Box>
	);
};

export default StickyHeader;
