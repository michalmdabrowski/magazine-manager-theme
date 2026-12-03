import { Box, Grid, useTheme } from '@mui/material';
import React from 'react';

type Props = {
	content: any;
};

const Image = ({ content }: Props) => {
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
				m={'40px 0 40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				{content.img ? (
					<Box
						component={'img'}
						alt={content.img.alt}
						src={content.img.url}
						width={'100%'}
					/>
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default Image;
