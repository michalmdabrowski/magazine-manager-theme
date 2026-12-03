import React from 'react';
import { Box, Grid, Typography, useTheme } from '@mui/material';
import { cleanUpHtml } from '@/utils/string-tools';
import slugify from 'slugify';

type Props = {
	content: any;
};

const ScheduleTable = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();

	return (
		<Grid
			id={slugify(content.title)}
			container
			sx={{ overflow: { xs: 'hidden', sm: 'auto' } }}
		>
			<Grid
				container
				item
				p={'40px 0px 40px'}
				display={'flex'}
				justifyContent={'center'}
				// width={'100%'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '40px 0px 40px',
					},
					[breakpoints.down('sm')]: {
						width: 'auto',
					},
				}}
			>
				{content.title_above_section && (
					<Grid
						item
						xs={12}
						lg={10}
					>
						<Typography
							variant={'h1'}
							mb={'32px'}
							sx={{
								textTransform: 'uppercase',
								overflowWrap: 'break-word',
								[breakpoints.down('lg')]: {
									mx: '26px',
								},
							}}
						>
							{content.title_above_section}
						</Typography>
					</Grid>
				)}
				{content.day &&
					content.day.map((day: any, index: number) => {
						return (
							<Grid key={index}>
								<Grid
									container
									justifyContent={'center'}
									borderTop={`${index === 0 ? '1px' : '0px'} solid ${palette.primary.main}`}
									borderBottom={`1px solid ${palette.primary.main}`}
								>
									<Grid
										item
										xs={12}
										lg={10}
									>
										<Typography
											fontSize={'20px'}
											fontWeight={'700'}
											color={palette.secondary.main}
											textTransform={'uppercase'}
											my={'24px'}
											sx={{
												[breakpoints.down('lg')]: {
													m: '24px 30px',
												},
											}}
										>
											{day.date}
										</Typography>
									</Grid>
								</Grid>
								{day.entry &&
									day.entry.map((entry: any, index: number) => {
										const cleanEntryDescription = cleanUpHtml(entry.description);
										const cleanEntryTitle = cleanUpHtml(entry.details.title);
										return (
											<Grid
												key={index}
												container
												justifyContent={'center'}
												borderBottom={`1px solid ${palette.primary.main}`}
											>
												<Grid
													item
													xs={12}
													mr={{ sm: '24px' }}
													display={'flex'}
													justifyContent={{ sm: 'space-between' }}
													sx={{
														[breakpoints.down('lg')]: {
															pr: '26px',
														},
														[breakpoints.down('sm')]: {
															pr: '0',
														},
													}}
												>
													<Box
														display={'flex'}
														my={'24px'}
														px={'12px'}
														minWidth={'8%'}
														maxWidth={'10%'}
														sx={{
															[breakpoints.down('md')]: {
																minWidth: '80px',
															},
															[breakpoints.down('sm')]: {
																minWidth: '50px',
																px: '0px',
															},
														}}
													>
														<Typography
															fontSize={'18px'}
															fontWeight={'600'}
															color={palette.primary.main}
															width={'max-content'}
															textAlign={'center'}
															sx={{
																[breakpoints.down('sm')]: {
																	px: '5px',
																	fontSize: '12px',
																},
															}}
														>
															{entry.time.start_hour}-{entry.time.until_hour}
														</Typography>
													</Box>
													<Box
														display={'flex'}
														justifyContent={'flex-end'}
														borderLeft={`1px solid ${palette.primary.main}`}
														px={'10px'}
														gap={'24px'}
														minWidth={{ xs: '30%', sm: '45%' }}
														maxWidth={{ xs: '30%', sm: '45%' }}
														flexDirection={'column-reverse'}
														sx={{
															[breakpoints.down('sm')]: {
																'& div': {
																	width: '100%',
																	mt: '0',
																},
															},
														}}
													>
														{entry.details.title && (
															<Box
																fontSize={'18px'}
																fontWeight={'600'}
																color={palette.primary.main}
																mb={'24px'}
																sx={{
																	'& *': {
																		m: '0',
																		p: '0',
																		fontFamily: typography.body2.fontFamily,
																	},
																	'& ul, & ol': {
																		padding: 0,
																	},
																	'& li': {
																		margin: '20px 0 20px 10px',
																	},
																	[breakpoints.down('lg')]: {
																		'& *': { whiteSpace: 'normal' },
																	},
																	[breakpoints.down('md')]: {
																		fontSize: '14px',
																	},
																	[breakpoints.down('sm')]: {
																		fontSize: '12px',
																	},
																}}
																dangerouslySetInnerHTML={{
																	__html: cleanEntryTitle,
																}}
															/>
														)}
														{entry.details.participants && (
															<Box
																display={'flex'}
																flexDirection={'column'}
																gap={'24px'}
																mt={'24px !important'}
															>
																{entry.details.participants.map((participant: any, index: number) => {
																	return (
																		<Box
																			key={index}
																			display={'flex'}
																			flexDirection={'column'}
																			gap={'8px'}
																		>
																			<Typography
																				fontSize={'18px'}
																				fontWeight={'500'}
																				color={palette.primary.main}
																			>
																				{participant.name}
																			</Typography>
																			<Typography
																				fontSize={'14px'}
																				fontWeight={'600'}
																				color={palette.secondary.main}
																				textTransform={'uppercase'}
																				sx={{
																					[breakpoints.down('md')]: {
																						fontSize: '10px',
																					},
																				}}
																			>
																				{participant.company_name_and_role}
																			</Typography>
																		</Box>
																	);
																})}
															</Box>
														)}
													</Box>
													<Box
														display={'flex'}
														justifyContent={'center'}
														borderLeft={`1px solid ${palette.primary.main}`}
														width={'100%'}
														minWidth={{ xs: '40%', sm: '45%' }}
														maxWidth={{ xs: '40%', sm: '45%' }}
														pl={'10px'}
														pr={{ xs: '10px', sm: 0 }}
													>
														{entry.description && (
															<Box
																fontSize={'16px'}
																fontWeight={'400'}
																color={palette.primary.main}
																sx={{
																	maxWidth: '-webkit-fill-available',
																	overflowWrap: 'break-word',
																	'& ul, & ol': {
																		padding: 0,
																	},
																	'& li': {
																		margin: '20px 0 20px 10px',
																	},
																	'& *': {
																		fontFamily: typography.body2.fontFamily,
																	},
																	[breakpoints.down('lg')]: {
																		'& *': { whiteSpace: 'normal' },
																	},
																	[breakpoints.down('md')]: {
																		fontSize: '14px',
																	},
																}}
																dangerouslySetInnerHTML={{
																	__html: cleanEntryDescription,
																}}
															/>
														)}
													</Box>
												</Grid>
											</Grid>
										);
									})}
							</Grid>
						);
					})}
			</Grid>
		</Grid>
	);
};

export default ScheduleTable;
