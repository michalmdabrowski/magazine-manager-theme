import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import theme from '@/styles/theme';
import { cleanUpHtml } from '@/utils/string-tools';

type Props = {
	header: string;
	headerFontSize: string;
	headerFontWeight: string;
	headerLineHeight: string;
	description: string;
};

const TitleWithWYSIWYGEditor = ({ header, description, headerFontSize, headerFontWeight, headerLineHeight }: Props) => {
	const { typography, palette } = useTheme();
	const clean: any = cleanUpHtml(description);

	return (
		<>
			{header && (
				<Typography
					component={'h1'}
					variant={'h2'}
					mb={'24px'}
					textTransform={'uppercase'}
					sx={{
						fontSize: headerFontSize,
						fontWeight: headerFontWeight,
						lineHeight: headerLineHeight,
						color: palette.primary.main,
					}}
				>
					{header}
				</Typography>
			)}
			<Box
				sx={{
					[theme.breakpoints.down('sm')]: {
						padding: '0',
					},
					'& *::marker': {
						fontSize: '6px',
					},
				}}
			>
				{description && (
					<Box
						sx={{
							fontSize: typography.body2.fontSize,
							fontWeight: typography.h5.fontWeight,
							color: palette.primary.main,
							'& ul': {
								padding: 0,
							},
							'& li': {
								margin: '20px 0 20px 10px',
							},
							[theme.breakpoints.down('lg')]: {
								'& *': { whiteSpace: 'normal' },
							},
						}}
						dangerouslySetInnerHTML={{
							__html: clean,
						}}
					/>
				)}
			</Box>
		</>
	);
};

export default TitleWithWYSIWYGEditor;
