import { useEffect, useState } from 'react';
import { Box, Button, Divider, Grid, Typography, useTheme } from '@mui/material';
import Apostrophe from '@/ui/icons/Apostrophe';
import { cleanUpHtml } from '@/utils/string-tools';
import { Author } from '@/model/Article';

type Props = {
	content: any;
};

const AuthorText = ({ content }: Props) => {
	const { breakpoints, palette } = useTheme();
	const clean = cleanUpHtml(content.text);
	const author = Author.fromApiResponse(content?.author?.acf);

	return (
		<Grid
			id={content.id}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				border={`1px solid ${palette.secondary.main}`}
				mb={'46px'}
				p={'24px'}
				gap={'16px'}
				sx={{
					[breakpoints.down('lg')]: {
						mx: '26px',
					},
				}}
			>
				<Box
					width={'100%'}
					height={'100%'}
					display={'flex'}
					flexDirection={'column'}
					gap={'16px'}
					p={'24px'}
					bgcolor={palette.secondary.light}
					sx={{
						[breakpoints.down('sm')]: {
							p: '24px 12px',
						},
					}}
				>
					<Box
						sx={{
							'& svg': {
								transform: 'rotate(180deg)',
							},
							'& *': {
								fill: palette.primary.main,
							},
							[breakpoints.down('sm')]: {
								'& svg': { transform: 'rotate(180deg) scale(80%)' },
							},
						}}
					>
						<Apostrophe />
					</Box>
					<Box
						display={'flex'}
						flexDirection={'column'}
						alignSelf={'stretch'}
					>
						<Box
							mb={'30px'}
							sx={{
								fontSize: '16px',
								fontStyle: 'italic',
								color: palette.primary.main,
								p: 0,
								pb: '16px',
								m: 0,
								'& p': {
									my: '16px',
								},
								'& *': {
									p: 0,
									m: 0,
								},
								'& ul': {
									padding: 0,
								},
								'& li': {
									margin: '20px 0 20px 10px',
								},
								[breakpoints.down('lg')]: {
									'& *': { whiteSpace: 'normal' },
								},
								[breakpoints.down('sm')]: {
									'& *': { fontSize: '14px' },
								},
							}}
							dangerouslySetInnerHTML={{
								__html: clean,
							}}
						/>
						<Box
							alignSelf={'flex-end'}
							sx={{
								'& *': {
									fill: palette.primary.main,
								},
								[breakpoints.down('sm')]: {
									'& svg': { transform: 'scale(80%)' },
								},
							}}
						>
							<Apostrophe />
						</Box>
						{author && (
							<Box
								display={'flex'}
								alignItems={'center'}
								width={'100%'}
								gap={'16px'}
							>
								<Box>
									{author.authorAvatar.url && (
										<Box>
											<Box
												display={'flex'}
												justifyContent={'center'}
												alignItems={'center'}
												border={`1px solid ${palette.secondary.main}`}
												borderRadius={'100%'}
												width={'75px'}
												sx={{
													aspectRatio: '1/1',
												}}
											>
												<Box
													borderRadius={'100%'}
													width={'67px'}
													height={'67px'}
													sx={{
														backgroundImage: `url(${author.authorAvatar.url ? author.authorAvatar.url : ''})`,
														backgroundPosition: 'center',
														backgroundSize: 'cover',
													}}
												/>
											</Box>
										</Box>
									)}
								</Box>
								<Box
									display={'flex'}
									flexDirection={'column'}
									alignItems={'flex-start'}
									gap={'40px'}
								>
									<Box
										display={'flex'}
										flexDirection={'column'}
										alignItems={'flex-start'}
										gap={'4px'}
									>
										<Typography
											color={palette.secondary.main}
											fontSize={'14px'}
											fontWeight={'600'}
											textTransform={'uppercase'}
										>
											{author.authorName && author.authorName} {author.authorSurname && author.authorSurname}
										</Typography>
										<Typography
											color={palette.primary.main}
											fontSize={'14px'}
											fontWeight={'500'}
										>
											{author.authorRole && author.authorRole}
											<br />
											{author.authorCompany && author.authorCompany}
										</Typography>
									</Box>
								</Box>
							</Box>
						)}
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
};

export default AuthorText;
