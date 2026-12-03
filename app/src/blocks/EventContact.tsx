import { Box, Grid, Typography, useTheme } from '@mui/material';
import MailIcon from '@/ui/icons/MailIcon';
import PhoneIcon from '@/ui/icons/PhoneIcon';
import slugify from 'slugify';

type Props = {
	content: any;
};

const EventContact = ({ content }: Props) => {
	const { breakpoints, palette } = useTheme();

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
				p={'64px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'48px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '64px 26px 40px',
					},
				}}
			>
				{content.title_above_section ? (
					<Typography
						variant={'h1'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title_above_section}
					</Typography>
				) : (
					''
				)}
				<Box
					display={'flex'}
					gap={'48px'}
					flexDirection={'column'}
					alignItems={'flex-start'}
				>
					{content.header_and_contacts
						? content.header_and_contacts.map((block: any, index: number) => {
								return (
									<Box
										key={index}
										width={'100%'}
										display={'flex'}
										gap={'24px'}
										flexDirection={'column'}
										pb={'40px'}
									>
										<Typography
											fontSize={'24px !important'}
											fontWeight={'500'}
											lineHeight={'29px'}
											textTransform={'uppercase'}
										>
											{block.header ? block.header : ''}
										</Typography>
										<Box
											key={index}
											display={'flex'}
											justifyContent={'space-between'}
											flexWrap={'wrap'}
											alignItems={'flex-start'}
											p={'0px'}
											gap={'16px'}
											rowGap={'16px'}
											sx={{
												[breakpoints.down('md')]: {
													flexDirection: 'column',
													rowGap: '48px',
												},
											}}
										>
											{block.contacts
												? block.contacts.map((contact: any, index: number) => {
														return (
															<Box
																key={index}
																display={'flex'}
																alignItems={'flex-start'}
																p={'0px'}
																gap={'24px'}
																width={'49%'}
																sx={{
																	[breakpoints.down('lg')]: {
																		gap: '16px',
																	},
																	[breakpoints.down('md')]: {
																		width: '100%',
																	},
																	[breakpoints.down('sm')]: {
																		flexDirection: 'column',
																		alignItems: 'center',
																		'& *': {
																			textAlign: 'center',
																		},
																	},
																}}
															>
																<Box
																	component={'img'}
																	src={contact.image.url}
																	alt={contact.image.alt}
																	sx={{
																		width: '173px',
																		height: '173px',
																		objectFit: 'cover',
																	}}
																/>
																<Box
																	display={'flex'}
																	flexDirection={'column'}
																	alignItems={'flex-start'}
																	py={'16px'}
																	gap={'40px'}
																	sx={{
																		[breakpoints.down('sm')]: {
																			gap: '20px',
																		},
																	}}
																>
																	<Box
																		display={'flex'}
																		flexDirection={'column'}
																		alignItems={'flex-start'}
																		p={'0px'}
																		gap={'8px'}
																		sx={{
																			[breakpoints.down('sm')]: {
																				width: '100%',
																			},
																		}}
																	>
																		<Typography
																			fontSize={'18px'}
																			fontWeight={'600'}
																			lineHeight={'22px'}
																			color={palette.secondary.main}
																			textTransform={'uppercase'}
																			sx={{
																				[breakpoints.down('sm')]: {
																					width: '100%',
																				},
																			}}
																		>
																			{contact.position}
																		</Typography>
																		<Typography
																			fontSize={'18px'}
																			fontWeight={'500'}
																			lineHeight={'22px'}
																			color={palette.primary.main}
																			sx={{
																				[breakpoints.down('sm')]: {
																					width: '100%',
																				},
																			}}
																		>
																			{contact.name}
																		</Typography>
																	</Box>
																	<Box
																		display={'flex'}
																		flexDirection={'column'}
																		alignItems={'flex-start'}
																		p={'0px'}
																		gap={'8px'}
																		sx={{
																			[breakpoints.down('sm')]: {
																				width: '100%',
																				justifyContent: 'center',
																			},
																		}}
																	>
																		{contact.email ? (
																			<Box
																				display={'flex'}
																				alignItems={'center'}
																				p={'0px'}
																				gap={'8px'}
																				sx={{
																					[breakpoints.down('sm')]: {
																						width: '100%',
																						justifyContent: 'center',
																					},
																				}}
																			>
																				<MailIcon />
																				<Typography
																					fontSize={'16px'}
																					fontWeight={'400'}
																					lineHeight={'20px'}
																					onClick={() => (window.location.href = 'mailto:' + contact.email)}
																					sx={{
																						textDecoration: 'underline',
																						'&:hover': {
																							cursor: 'pointer',
																							color: palette.secondary.main,
																						},
																					}}
																				>
																					{contact.email}
																				</Typography>
																			</Box>
																		) : (
																			''
																		)}
																		{contact.phone_number ? (
																			<Box
																				display={'flex'}
																				alignItems={'center'}
																				p={'0px'}
																				gap={'8px'}
																				sx={{
																					[breakpoints.down('sm')]: {
																						width: '100%',
																						justifyContent: 'center',
																					},
																				}}
																			>
																				<PhoneIcon />
																				<Typography
																					fontSize={'16px'}
																					fontWeight={'400'}
																					lineHeight={'20px'}
																					onClick={() => (window.location.href = 'tel:' + contact.phone_number)}
																					sx={{
																						textDecoration: 'underline',
																						'&:hover': {
																							cursor: 'pointer',
																							color: palette.secondary.main,
																						},
																					}}
																				>
																					{contact.phone_number}
																				</Typography>
																			</Box>
																		) : (
																			''
																		)}
																	</Box>
																</Box>
															</Box>
														);
													})
												: ''}
										</Box>
									</Box>
								);
							})
						: ''}
				</Box>
			</Grid>
		</Grid>
	);
};

export default EventContact;
