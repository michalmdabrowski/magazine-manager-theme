import React, { useState } from 'react';
import { Typography, Grid, Box, Link, useTheme } from '@mui/material';
import theme from '@/styles/theme';
import { cleanUpHtml } from '@/utils/string-tools';

type Props = {
	content: any;
};

const TitleWithSwitchContent = ({ content }: Props) => {
	const { typography, palette } = useTheme();
	const [active, setActive] = useState(0);
	const typeText = content?.type ? content?.type : 'h1';

	return (
		<>
			<Grid
				container
				justifyContent={'center'}
			>
				<Grid
					item
					xs={12}
					lg={10}
					p={'64px 0px 40px'}
					sx={{
						[theme.breakpoints.down('lg')]: {
							padding: '64px 26px 40px',
						},
					}}
				>
					{content.title && (
						<Typography
							component={typeText}
							variant={'h1'}
							mb={'32px'}
							sx={{ textTransform: 'uppercase' }}
						>
							{content.title}
						</Typography>
					)}
					<Box
						width={'100%'}
						display={'flex'}
						gap={'32px'}
						sx={{
							[theme.breakpoints.down('sm')]: {
								flexDirection: 'column',
							},
						}}
					>
						<Box
							width={'40%'}
							display={'flex'}
							flexDirection={'column'}
							sx={{
								[theme.breakpoints.down('sm')]: {
									width: '100%',
								},
							}}
						>
							{content.section &&
								content.section.map((section: any, index: number) => {
									return (
										<Link
											key={index}
											className='sectionsButton'
											sx={{
												display: 'flex',
												justifyContent: 'flex-end',
												borderBottom: `1px solid ${theme.palette.secondary.main}`,
												textDecoration: 'none',
												paddingY: '16px',
												cursor: 'pointer',
												[theme.breakpoints.down('sm')]: {
													justifyContent: 'center',
												},
											}}
											onClick={() => {
												setActive(index);
											}}
										>
											<Typography
												fontSize={'20px'}
												fontWeight={active === index ? '700' : '500'}
												lineHeight={'24.4px'}
												textTransform={'uppercase'}
												textAlign={'center'}
												sx={{
													[theme.breakpoints.down('sm')]: {
														fontSize: '16px',
													},
												}}
											>
												{section.header ? section.header : ''}
											</Typography>
										</Link>
									);
								})}
						</Box>
						{content.section[active] && (
							<Box
								width={'60%'}
								pt={'16px'}
								ml={'32px'}
								sx={{
									[theme.breakpoints.down('sm')]: {
										width: '100%',
										margin: '0',
									},
								}}
							>
								{content.section[active].header && (
									<Typography
										variant={'h2'}
										mb={'24px'}
										textTransform={'uppercase'}
										sx={{
											fontSize: '30px',
											fontWeight: '700',
											lineHeight: '36.5px',
											color: palette.primary.main,
											textAlign: { xs: 'center', sm: 'unset' },
										}}
									>
										{content.section[active].header}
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
									{content.section[active].description && (
										<Box
											sx={{
												fontSize: typography.body2.fontSize,
												fontWeight: typography.h5.fontWeight,
												color: palette.primary.main,
												textAlign: { xs: 'center', sm: 'unset' },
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
												__html: cleanUpHtml(content.section[active].description),
											}}
										/>
									)}
								</Box>
							</Box>
						)}
					</Box>
				</Grid>
			</Grid>
		</>
	);
};

export default TitleWithSwitchContent;
