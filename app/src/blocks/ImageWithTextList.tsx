import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import ImageWithText from '@/components/ImageWithText';
import theme from '@/styles/theme';
import slugify from 'slugify';

type Props = {
	content: any;
};

const ImageWithTextList = ({ content }: Props) => {
	const typeText = content?.type ? content?.type : 'h1';
	return (
		<Grid
			id={slugify(content.title ? content.title : '')}
			container
			justifyContent={'center'}
			sx={{
				backgroundColor: `${content.background_color ? content.background_color : 'secondary.light'}`,
			}}
		>
			<Grid
				item
				p={{ xs: '40px 26px', lg: '40px 0px' }}
				xs={12}
				lg={10}
				display={'flex'}
				flexDirection={'column'}
				justifyContent={'center'}
				alignItems={'center'}
			>
				{content.title_above_section && (
					<Typography
						component={typeText}
						variant={'h1'}
						lineHeight={'44px'}
						color={content.title_font_color ? content.title_font_color : 'secondary.main'}
						mb={'64px'}
						sx={{
							width: '100%',
							textTransform: 'uppercase',
							wordWrap: 'break-word',
							overflowWrap: 'break-word',
						}}
					>
						{content.title_above_section}
					</Typography>
				)}
				{content.entry && (
					<Box
						width={'100%'}
						display={'flex'}
						flexWrap={'wrap'}
						gap={'40px'}
						rowGap={'64px'}
						justifyContent={'space-between'}
						sx={{
							'& *': {
								color: `${content.font_color ? content.font_color : theme.palette.primary.main}`,
							},
						}}
					>
						{content.entry.map((entry: any, index: number) => {
							let isLast = index % 3 > 1 || index === content.entry.length - 1;
							return (
								<ImageWithText
									key={index}
									entry={entry}
									isLast={isLast}
								/>
							);
						})}
					</Box>
				)}
			</Grid>
		</Grid>
	);
};

export default ImageWithTextList;
