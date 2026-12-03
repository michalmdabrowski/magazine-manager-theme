import { getRelativeLink } from '@/utils/string-tools';
import { Card, CardActions, CardContent, Typography, Link, Divider, useTheme, Box } from '@mui/material';
import { Arrow } from '@/ui/icons/Arrow';

function SliderArticles({ article, url }: any) {
	const { typography, palette } = useTheme();

	const urlArticle = url === 'indvidual' ? article.slider_img.url : '';

	return (
		<Box
			display='flex'
			flexDirection='column'
			sx={{
				width: '100%',
				height: 'auto',
				boxShadow: urlArticle ? 'inset 0 0 0 1000px rgba(0, 0, 0, 0.4)' : '',
				backgroundImage: `url(${urlArticle})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			}}
		>
			<Link
				href={getRelativeLink(article.slider_link.url)}
				target={article.slider_link ? article.slider_link.target : ''}
				sx={{
					textDecoration: 'none',
				}}
			>
				<Card
					sx={{
						border: 'none',
						boxShadow: 'none',
						backgroundColor: 'inherit',
						overflow: 'visible',
						padding: {
							xs: '50px 32px 20.5px 32px',
							sm: '50px 80px 20.5px 150px',
							md: '50px 10px 20.5px 28px',
							lg: '50px 40px 20.5px 50px',
							xl: '50px 40px 20.5px 125px',
						},
					}}
				>
					<CardContent
						sx={{
							padding: 0,
							minHeight: { xs: '210px', sm: '160px', md: '240px', lg: '220px' },
						}}
					>
						<Typography
							sx={{
								fontSize: typography.h6.fontSize,
								fontWeight: 400,
								textTransform: typography.h6.textTransform,
								color: palette.orange.main,
								fontFamily: typography.h6.fontFamily,
							}}
							color='text.secondary'
							gutterBottom
						>
							{article.slider_heading}
						</Typography>
						<Typography
							sx={{
								fontSize: typography.subtitle1.fontSize,
								fontWeight: typography.subtitle1.fontWeight,
								fontFamily: typography.subtitle1.fontFamily,
								color: palette.primary.light,
								paddingBottom: '8px',
							}}
						>
							{article.slider_title}
						</Typography>
						<Typography
							sx={{
								paddingBottom: '10px',
								fontSize: typography.subtitle2.fontSize,
								fontWeight: typography.subtitle2.fontWeight,
								fontFamily: typography.subtitle2.fontFamily,
								color: palette.primary.light,
								width: { xs: '95%', sm: '75%', md: '89%', lg: '85%' },
							}}
						>
							{article.slider_desc}
						</Typography>
					</CardContent>
					<CardActions sx={{ paddingRight: '20px' }}>
						<Box
							sx={{
								display: 'flex',
								alignItems: 'center',
								textDecoration: 'underline',
								fontSize: typography.subtitle2.fontSize,
								fontWeight: typography.subtitle2.fontWeight,
								fontFamily: typography.subtitle2.fontFamily,
								marginLeft: 'auto',
								color: palette.primary.light,
								width: { xs: '39%', sm: '45%', md: '40%' },
							}}
						>
							<Box
								component='span'
								pr={1}
							>
								Przeczytaj
							</Box>
							<Arrow color='white' />
						</Box>
					</CardActions>
				</Card>
			</Link>
			<Divider
				sx={{
					backgroundColor: palette.primary.light,
				}}
			/>
		</Box>
	);
}

export default SliderArticles;
