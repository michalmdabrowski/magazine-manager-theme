import React from 'react';
import { Box, Grid, Typography, useTheme } from '@mui/material';
import slugify from 'slugify';

type Props = {
	content: any;
};

const ImagesWithTitles = ({ content }: Props) => {
	const { breakpoints } = useTheme();
	let counter = 0;
	const columns = content?.column_amount ? content?.column_amount : '3';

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
				flexDirection={'column'}
				display={'flex'}
			>
				{content.title_with_images
					? content.title_with_images.map((block: any, index: number) => {
							counter = 0;
							return (
								<Box
									key={index}
									display={'flex'}
									flexDirection={'column'}
									p={{ xs: '64px 26px 40px', lg: '64px 0px 40px' }}
									gap={'40px'}
									sx={{
										[breakpoints.down('lg')]: {
											p: '64px 26px 40px',
										},
									}}
								>
									<Typography
										variant={'h1'}
										sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
									>
										{block.images_title}
									</Typography>
									<Box
										display={'grid'}
										justifyContent={'space-between'}
										alignItems={'center'}
										flexWrap={'wrap'}
										gap={'10px'}
										width={'100%'}
										rowGap={'64px'}
										p={'0px'}
										sx={{
											gridTemplateColumns: {
												sm: 'repeat(auto-fill, minmax(200px, 1fr))',
												lg: `repeat(${columns}, 1fr)`,
											},
											gridTemplateRows: 'auto',
											[breakpoints.down('sm')]: {
												justifyContent: 'center',
												alignItems: 'center',
												gridTemplateColumns: `1fr`,
											},
											'&:after': {
												display: `${block.images.length % 3 > 0.5 ? 'block' : 'none'}`,
												content: "''",
												flexBasis: '25%',
												width: '100%',
												maxWidth: '218px',
												height: '15px',
												[breakpoints.down('md')]: {
													display: 'none',
												},
											},
										}}
									>
										{block.images
											? block.images.map((image: any, index: number) => {
													counter === +columns ? (counter = 1) : counter++;
													return (
														<Box
															key={index}
															display={'flex'}
															justifyContent={{
																xs: 'center',
																lg: counter === 1 ? 'flex-start' : counter <= +columns - 1 ? 'center' : 'flex-end',
															}}
															onClick={() =>
																typeof window !== 'undefined' &&
																image.image_link !== '' &&
																window.open(image.image_link, '_blank')
															}
															sx={{
																flexBasis: '25%',
																cursor: image.image_link !== '' ? 'pointer' : 'auto',
															}}
														>
															<Box
																component={'img'}
																src={image.image.url}
																alt={image.image.alt}
																sx={{
																	width: '100%',
																	maxWidth: '218px',
																	height: 'auto',
																	objectFit: 'cover',
																}}
															/>
														</Box>
													);
												})
											: ''}
									</Box>
								</Box>
							);
						})
					: ''}
			</Grid>
		</Grid>
	);
};

export default ImagesWithTitles;
