import theme from '@/styles/theme';
import { cleanUpHtml } from '@/utils/string-tools';
import { Box, Grid, Typography, useTheme } from '@mui/material';
import React from 'react';
import slugify from 'slugify';

type Props = {
	content: any;
};

const TitleWithTextEvent = ({ content }: Props) => {
	const { breakpoints } = useTheme();
	const clean: any = cleanUpHtml(content.text);

	return (
		<Grid
			id={slugify(content.title)}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				p={'40px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '40px 26px 40px',
					},
				}}
			>
				{content.title_above_section ? (
					<Typography
						variant='h2'
						sx={{
							textTransform: 'uppercase',
							[theme.breakpoints.down('md')]: {
								fontSize: '32px',
							},
						}}
					>
						{content.title_above_section}
					</Typography>
				) : (
					''
				)}
				{clean ? (
					<Box
						sx={{
							fontSize: '18px',
							fontWeight: 400,
							lineHeight: '24px',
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
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default TitleWithTextEvent;
