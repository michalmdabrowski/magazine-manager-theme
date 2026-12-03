import React from 'react';
import { Box, Grid, useTheme } from '@mui/material';
import { cleanUpHtml } from '@/utils/string-tools';

type Props = {
	content: any;
};

const TextEditor = ({ content }: Props) => {
	const { typography, palette, breakpoints } = useTheme();
	const clean = cleanUpHtml(content.editor);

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
				}}
			>
				{content.editor ? (
					<Box
						mb={'30px'}
						sx={{
							fontSize: typography.body2.fontSize,
							fontWeight: typography.body2.fontWeight,
							color: palette.primary.main,
							'& li': {
								margin: '20px 0 20px -20px',
							},
							[breakpoints.down('lg')]: {
								'& *': { whiteSpace: 'normal' },
							},
						}}
						dangerouslySetInnerHTML={{
							__html: clean,
						}}
					/>
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default TextEditor;
