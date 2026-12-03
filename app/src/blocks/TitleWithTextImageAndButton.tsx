import ButtonLine from '@/ui/icons/ButtonLine';
import { cleanUpHtml, getRelativeLink } from '@/utils/string-tools';
import { Box, Grid, Link, Typography, useTheme } from '@mui/material';
import slugify from 'slugify';

type Props = {
	content: any;
};

const TitleWithTextImageAndButton = ({ content }: Props) => {
	const { palette, breakpoints, typography } = useTheme();
	const typeText = content?.type ? content?.type : 'h1';

	return (
		<Grid
			container
			id={slugify(content.title ? content.title : '')}
			justifyContent={'center'}
			pb={'32px'}
			sx={{
				maxWidth: '100%',
				overflow: 'hidden',
			}}
		>
			{content.text_content &&
				content.text_content.map((block: any, index: any) => {
					const clean: any = block.text_first ? cleanUpHtml(block.text_first) : cleanUpHtml(block.text);
					const cleanSecond: any = block.text_second ? cleanUpHtml(block.text_second) : '';

					return (
						<Grid
							key={index}
							container
							justifyContent={'center'}
							position={'relative'}
							sx={{
								'& *': {
									color: block.font_color ? block.font_color : palette.primary.main,
								},
							}}
						>
							<Grid
								item
								xs={12}
								lg={10}
								display={'flex'}
								flexDirection={'column'}
								sx={{
									[breakpoints.down('lg')]: {
										p: '40px 26px 0px',
									},
								}}
							>
								{content.title_above_section && (
									<Typography
										component={typeText}
										variant={'h1'}
										sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
									>
										{content.title_above_section}
									</Typography>
								)}
								<Box
									key={index}
									display={'flex'}
									alignItems={content?.not_center_content ? 'start' : 'center'}
									justifyContent={'space-between'}
									py={'32px'}
									gap={'24px'}
									sx={{
										flexDirection: block.image_position === 'left' ? 'row-reverse' : 'row',
										'&::before': {
											content: '""',
											zIndex: '-1',
											top: '0',
											bottom: '0',
											left: '0',
											right: '0',
											position: 'absolute',
											width: '100%',
											height: 'inherit',
											backgroundColor: block.background_color ? block.background_color : 'transparent',
										},
										[breakpoints.down('sm')]: {
											flexDirection: block.image_position === 'left' ? 'column-reverse' : 'column',
											alignItems: 'flex-start',
										},
									}}
								>
									<Box
										sx={{
											width: `${block.image || block.acf_fc_layout === 'text_two_columns' ? '50%' : '100%'}`,
											fontSize: '16px',
											lineHeight: '24px',
											color: palette.primary.main,
											'& img': {
												height: 'auto',
												width: '100%',
											},
											'& p': {
												margin: 0,
											},
											'& ul': {
												padding: 0,
											},
											'& li': {
												margin: '20px 0 20px 10px',
											},
											'& *': {
												fontFamily: typography.body2.fontFamily,
												maxWidth: '100%',
											},
											'& strong': {
												fontSize: '18px',
											},
											'& h1, h2': {
												lineHeight: '40px',
											},
											[breakpoints.down('lg')]: {
												'& *': { whiteSpace: 'normal' },
											},
											[breakpoints.down('md')]: {
												fontSize: '14px',
											},
											[breakpoints.down('sm')]: {
												fontSize: '16px',
												width: '100%',
											},
										}}
										dangerouslySetInnerHTML={{
											__html: clean,
										}}
									/>
									{block.text_second && (
										<Box
											sx={{
												width: `${block.image || block.acf_fc_layout === 'text_two_columns' ? '50%' : '100%'}`,
												fontSize: '16px',
												lineHeight: '19.5px',
												color: palette.primary.main,
												'& img': {
													height: 'auto',
													width: '100%',
												},
												'& ul': {
													padding: 0,
												},
												'& li': {
													margin: '20px 0 20px 10px',
												},
												'& *': {
													fontFamily: typography.body2.fontFamily,
													maxWidth: '100%',
												},
												'& strong': {
													fontSize: '18px',
												},
												'& h1, h2': {
													lineHeight: '40px',
												},
												[breakpoints.down('lg')]: {
													'& *': { whiteSpace: 'normal' },
												},
												[breakpoints.down('md')]: {
													fontSize: '14px',
												},
												[breakpoints.down('sm')]: {
													fontSize: '16px',
													width: '100%',
												},
											}}
											dangerouslySetInnerHTML={{
												__html: cleanSecond,
											}}
										/>
									)}
									{block.image && (
										<Box
											width={'45%'}
											component={'img'}
											src={block.image.url}
											alt={block.image.alt}
											sx={{
												aspectRatio: '16/10',
												[breakpoints.down('sm')]: {
													width: '100%',
												},
											}}
										/>
									)}
								</Box>
							</Grid>
						</Grid>
					);
				})}
			{content.button.url && (
				<Box
					display={'flex'}
					justifyContent={'center'}
					mt={'28px'}
					mb={'64px'}
				>
					<Link
						href={getRelativeLink(content?.button?.url)}
						target={content?.button?.target}
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							gap: '8px',
							padding: '16px 24px',
							borderRadius: '40px',
							border: 1,
							borderColor: 'primary',
							fontSize: '16px',
							fontWeight: '500',
							textAlign: 'center',
							textTransform: 'none',
							textDecoration: 'none',
							fontFamily: `${typography.body1.fontFamily}`,
							'&:hover': {
								borderColor: 'secondary.main',
								bgcolor: 'transparent',
							},
							transition: 'all .15s ease-in-out',
						}}
					>
						<ButtonLine />
						{content?.button?.title}
					</Link>
				</Box>
			)}
		</Grid>
	);
};

export default TitleWithTextImageAndButton;
