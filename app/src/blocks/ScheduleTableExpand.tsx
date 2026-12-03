import React, { useState } from 'react';
import { Box, Grid, Typography, useTheme } from '@mui/material';
import { cleanUpHtml } from '@/utils/string-tools';
import slugify from 'slugify';
import { ArrowExpand } from '@/ui/icons/ArrowExpand';

type Props = {
	content: any;
};

const ScheduleTableExpand = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	const [active, setActive] = useState(-1);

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
							<Grid
								item
								key={index}
								display={'flex'}
								flexDirection={'column'}
								xs={12}
								lg={10}
							>
								<Grid
									container
									borderTop={`1px solid ${palette.primary.main}`}
								>
									<Grid item>
										<Typography
											fontSize={'20px'}
											fontWeight={'700'}
											color={palette.secondary.main}
											textTransform={'uppercase'}
											my={'24px'}
											ml={{ xs: '26px', lg: '24px' }}
										>
											{day.date}
										</Typography>
									</Grid>
								</Grid>
								{day.entry &&
									day.entry.map((entry: any, index: number) => {
										const cleanEntryDescription = cleanUpHtml(entry.details.description);
										const cleanEntryTitle = cleanUpHtml(entry.title);
										return (
											<Grid
												item
												key={index}
												display={'flex'}
												flexDirection={'column'}
												xs={12}
												lg={12}
											>
												<Grid
													container
													flexDirection={'column'}
													justifyContent={'center'}
													borderTop={`1px solid ${palette.primary.main}`}
													borderBottom={
														day.entry.length - 1 === index || active === index
															? `1px solid ${palette.primary.main}`
															: ''
													}
												>
													<Grid
														item
														xs={12}
														mx={{ xs: '12px', sm: '24px' }}
														display={'flex'}
														alignItems={'center'}
														flexDirection={{ xs: 'column', sm: 'row' }}
														gap={{ xs: '20px', sm: '50px', lg: '70px' }}
														my={{ xs: '20px', sm: '10px' }}
														sx={{
															cursor: `${entry.details.description || entry.details.participants.length > 0 ? 'pointer' : 'auto'}`,
															[breakpoints.down('lg')]: {
																pr: '26px',
															},
															[breakpoints.down('sm')]: {
																pr: '0',
															},
														}}
														onClick={() => {
															if (entry.details.description || entry.details.participants.length > 0) {
																setActive((prevState) => (prevState === index ? -1 : index));
															}
														}}
													>
														<Box
															display={'flex'}
															my={{ sm: '24px' }}
															sx={{
																[breakpoints.down('sm')]: {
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
																		fontSize: '16px',
																	},
																}}
															>
																{entry.time.start_hour}
															</Typography>
														</Box>
														<Box
															display={'flex'}
															justifyContent={'center'}
															width={'100%'}
														>
															{entry.title && (
																<Box
																	fontSize={'16px'}
																	fontWeight={'400'}
																	color={palette.primary.main}
																	width={'100%'}
																	sx={{
																		maxWidth: '-webkit-fill-available',
																		overflowWrap: 'break-word',
																		'& ul, & ol': {
																			padding: 0,
																		},
																		'& li': {
																			margin: '20px 0 20px 10px',
																		},
																		'& p': {
																			margin: 0,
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
																		__html: cleanEntryTitle,
																	}}
																/>
															)}
														</Box>
														<Box
															sx={{
																transform: active === index ? 'rotate(180deg)' : '',
															}}
														>
															{(entry.details.description || entry.details.participants.length > 0) && (
																<ArrowExpand color={'#1D1D1B'} />
															)}
														</Box>
													</Grid>
												</Grid>
												{active === index && (
													<Box
														display={'flex'}
														px={{ xs: '12px', sm: '24px' }}
														gap={{ xs: '12px', sm: '24px' }}
														flexDirection={'row-reverse'}
														borderBottom={day.entry.length - 1 === index ? `1px solid ${palette.primary.main}` : ''}
														sx={{
															[breakpoints.down('sm')]: {
																'& div': {
																	width: '100%',
																	mt: '0',
																},
															},
														}}
													>
														{entry.details.description && (
															<Box
																fontSize={'18px'}
																fontWeight={'400'}
																color={palette.primary.main}
																my={{ xs: 0, sm: '24px' }}
																py={{ xs: '20px', sm: 0 }}
																pr={{ xs: 0, sm: '74px' }}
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
																	__html: cleanEntryDescription,
																}}
															/>
														)}
														{entry.details.participants && (
															<Box
																display={'flex'}
																flexDirection={'column'}
																borderRight={entry.details.description ? `1px solid ${palette.primary.main}` : ''}
																gap={'24px'}
																pr={{ xs: '12px', sm: '60px', md: '100px' }}
																flexBasis={'100%'}
																py={{ xs: '20px', sm: '24px' }}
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
																				fontWeight={'600'}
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
												)}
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

export default ScheduleTableExpand;
