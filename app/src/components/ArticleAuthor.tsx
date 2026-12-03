import FacebookIcon from '@/ui/icons/FacebookIcon';
import InstagramIcon from '@/ui/icons/InstagramIcon';
import LinkedInIcon from '@/ui/icons/LinkedInIcon';
import TwitterIcon from '@/ui/icons/TwitterIcon';
import WebIcon from '@/ui/icons/WebIcon';
import YoutubeIcon from '@/ui/icons/YoutubeIcon';
import { Box, Grid, Link, Typography, useTheme } from '@mui/material';
import React from 'react';

type Props = {
	content: any;
};

const ArticleAuthor = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	return (
		<>
			{content.length > 0 && (
				<Grid
					container
					justifyContent={'center'}
					bgcolor={palette.customColors.main}
				>
					<Grid
						item
						xs={12}
						lg={10}
						display={'flex'}
						flexDirection={'column'}
						py={'48px'}
						gap={'48px'}
						sx={{
							[breakpoints.down('lg')]: {
								p: '48px 26px',
							},
						}}
					>
						{content.map((author: any, index: number) => {
							return (
								<Box
									key={index}
									display={'flex'}
									gap={'24px'}
									maxWidth={'55.5vw'}
									sx={{
										[breakpoints.down('lg')]: {
											maxWidth: '100%',
										},
										[breakpoints.down('md')]: {
											flexDirection: 'column',
											width: '100%',
											alignItems: 'center',
											justifyContent: 'center',
											'& * p': {
												width: '100%',
												textAlign: 'center',
											},
										},
									}}
								>
									{author.authorAvatar.url && (
										<Box>
											<Box
												display={'flex'}
												justifyContent={'center'}
												alignItems={'center'}
												border={`1px solid ${palette.secondary.main}`}
												borderRadius={'100%'}
												width={'209px'}
												sx={{
													aspectRatio: '1/1',
												}}
											>
												<Box
													component={'img'}
													src={author.authorAvatar.url ? author.authorAvatar.url : ''}
													alt={author.authorAvatar.alt ? author.authorAvatar.alt : ''}
													borderRadius={'100%'}
													width={'190px'}
													sx={{
														aspectRatio: '1/1',
													}}
												/>
											</Box>
										</Box>
									)}
									<Box
										display={'flex'}
										flexDirection={'column'}
										alignItems={'flex-start'}
										gap={'24px'}
									>
										<Box
											display={'flex'}
											py={'16px'}
											flexDirection={'column'}
											alignItems={'flex-start'}
											gap={'40px'}
										>
											<Box
												display={'flex'}
												flexDirection={'column'}
												gap={'4px'}
												sx={{
													[breakpoints.down('md')]: {
														width: '100%',
													},
												}}
											>
												<Typography
													color={palette.secondary.main}
													fontSize={'18px'}
													fontWeight={'600'}
													textTransform={'uppercase'}
												>
													{author.authorName && author.authorName} {author.authorSurname && author.authorSurname}
												</Typography>
												<Typography
													color={palette.primary.main}
													fontSize={'16px'}
													fontWeight={'500'}
												>
													{author.authorRole && author.authorRole}
													<br />
													{author.authorCompany && author.authorCompany}
												</Typography>
											</Box>
											<Typography
												color={palette.primary.main}
												fontSize={'16px'}
											>
												{author.authorBio && author.authorBio}
											</Typography>
										</Box>
										{author.socialMedia && (
											<Box
												display={'flex'}
												alignItems={'flex-start'}
												gap={'24px'}
												sx={{
													'& *': {
														cursor: 'pointer',
														transition: 'fill .15s ease-in-out',
													},
													'& svg:hover *': {
														fill: palette.secondary.main,
													},
													[breakpoints.down('md')]: {
														width: '100%',
														justifyContent: 'center',
													},
												}}
											>
												{author.socialMedia.author_linkedin && (
													<Link
														href={author.socialMedia.author_linkedin}
														target={'_blank'}
													>
														<LinkedInIcon />
													</Link>
												)}
												{author.socialMedia.author_facebook && (
													<Link
														href={author.socialMedia.author_facebook}
														target={'_blank'}
													>
														<FacebookIcon />
													</Link>
												)}
												{author.socialMedia.author_twitter && (
													<Link
														href={author.socialMedia.author_twitter}
														target={'_blank'}
													>
														<TwitterIcon />
													</Link>
												)}
												{author.socialMedia.author_instagram && (
													<Link
														href={author.socialMedia.author_instagram}
														target={'_blank'}
													>
														<InstagramIcon />
													</Link>
												)}
												{author.socialMedia.author_youtube && (
													<Link
														href={author.socialMedia.author_youtube}
														target={'_blank'}
													>
														<YoutubeIcon />
													</Link>
												)}
												{author.socialMedia.author_web_page && (
													<Link
														href={author.socialMedia.author_web_page}
														target={'_blank'}
													>
														<WebIcon />
													</Link>
												)}
											</Box>
										)}
									</Box>
								</Box>
							);
						})}
					</Grid>
				</Grid>
			)}
		</>
	);
};

export default ArticleAuthor;
