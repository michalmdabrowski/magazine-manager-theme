import React from 'react';
import { Grid, Typography, useTheme } from '@mui/material';

type Props = {
	content: any;
};

const Header = ({ content }: Props) => {
	const { breakpoints } = useTheme();

	return (
		<Grid
			id={content.id}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				flexDirection={'column'}
				display={'flex'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 0px',
					},
					h1: {
						fontSize: '46px',
						fontWeight: 600,
					},
					h2: {
						fontSize: '20px',
						// fontSize: '30px'
						fontWeight: 600,
					},
					h3: {
						fontSize: '18px',
						// fontSize: '30px',
						// fontSize: '23px'
						fontWeight: 600,
					},
					h4: {
						fontSize: '30px',
						// fontSize: '23px',
						// fontSize: '20px'
						fontWeight: 600,
					},
					h5: {
						fontSize: '23px',
						// fontSize: '16px',
						fontWeight: 600,
					},
					h6: {
						fontSize: '16px',
						// fontSize: '14px',
						fontWeight: 600,
					},
				}}
			>
				{content.header_text ? (
					<Typography
						variant={content.type}
						width={'100%'}
						sx={{ textTransform: 'none' }}
					>
						{content.header_text}
					</Typography>
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default Header;
