import React from 'react';
import { Box, Grid, useTheme } from '@mui/material';
import { cleanUpHtml } from '@/utils/string-tools';

type Props = {
	content: any;
};

const TextAndImage = ({ content }: Props) => {
	const { typography, palette, breakpoints } = useTheme();
	const clean = cleanUpHtml(content.text);

	return (
		<Box
			id={content.id}
			display={'flex'}
			alignItems={'center'}
			justifyContent={'space-between'}
			py={'32px'}
			gap={'24px'}
			flexDirection={content.which_side === 'left' ? 'row-reverse' : 'row'}
			sx={{
				[breakpoints.down('lg')]: {
					mx: '26px',
				},
				[breakpoints.down('sm')]: {
					flexDirection: `${content.which_side === 'left' ? 'column-reverse' : 'column'}`,
					alignItems: 'flex-start',
				},
			}}
		>
			<Box
				sx={{
					width: '100%',
					fontSize: '16px',
					color: palette.primary.main,
					'& p': {
						margin: 0,
					},
					'& ul': {
						padding: 0,
					},
					'& li': {
						margin: '20px 0 20px 10px',
					},
					'& *': {
						fontFamily: typography.body2.fontFamily,
					},
					'& strong': {
						fontSize: '18px',
					},
					[breakpoints.down('lg')]: {
						'& *': { whiteSpace: 'normal' },
					},
					[breakpoints.down('md')]: {
						fontSize: '14px',
					},
					[breakpoints.down('sm')]: {
						fontSize: '16px',
						width: '100%',
					},
				}}
				dangerouslySetInnerHTML={{
					__html: clean,
				}}
			/>
			{content.image && (
				<Box
					maxWidth={'50%'}
					component={'img'}
					src={content.image.url}
					alt={content.image.alt}
					sx={{
						aspectRatio: '16/10',
						[breakpoints.down('sm')]: {
							width: '100%',
							maxWidth: '100%',
						},
					}}
				/>
			)}
		</Box>
	);
};

export default TextAndImage;
