import React from 'react';
import { Typography, Box, Divider } from '@mui/material';
import theme from '@/styles/theme';

type Props = {
	entry: any;
	isLast: boolean;
};

const dividerElement: any = (
	<Divider
		orientation='vertical'
		sx={{
			alignSelf: 'flex-end',
			backgroundColor: 'customColors.grey',
			height: '128px',
			[theme.breakpoints.down('md')]: {
				display: 'none',
			},
		}}
	/>
);

const ImageWithText = ({ entry, isLast }: Props) => {
	return (
		<>
			<Box
				display={'flex'}
				flexDirection={'column'}
				justifyContent={'stretch'}
				alignItems={'center'}
				gap={'16px'}
				sx={{
					width: { xs: '100%', sm: '40%', md: '25%' },
				}}
			>
				{entry.image && (
					<Box
						component={'img'}
						src={entry.image.url}
						alt={entry.image.alt}
						sx={{ objectFit: 'cover' }}
					/>
				)}

				<Typography
					fontSize={'18px'}
					fontWeight={'600'}
					lineHeight={'24px'}
					textTransform={'uppercase'}
					sx={{
						textAlign: 'center',
					}}
				>
					{entry.header}
				</Typography>
				<Typography
					fontSize={'16px'}
					fontWeight={'400'}
					lineHeight={'24px'}
					align={'center'}
				>
					{entry.description}
				</Typography>
			</Box>
			{!isLast && dividerElement}
		</>
	);
};

export default ImageWithText;
