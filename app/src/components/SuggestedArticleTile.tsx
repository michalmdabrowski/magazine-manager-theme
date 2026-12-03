import NextLink from 'next/link';
import { getRelativeLink } from '@/utils/string-tools';
import {
	Grid,
	Card,
	CardActions,
	CardContent,
	Button,
	Typography,
	CardMedia,
	Link,
	Divider,
	useTheme,
	Box,
} from '@mui/material';
import { Arrow } from '@/ui/icons/Arrow';
import { Padlock } from '@/ui/icons/Padlock';

type Props = {
	article: any;
	isInArticle?: boolean;
};

const SuggestedArticleTile = ({ article, isInArticle }: Props) => {
	const { typography, palette } = useTheme();
	const slug = article.post_name ? article.post_name : article.slug;

	return (
		<>
			<Grid item>
				<Card
					sx={{
						border: 'none',
						boxShadow: 'none',
						backgroundColor: 'inherit',
					}}
				>
					<Link
						href={getRelativeLink('/artykuly/' + slug)}
						component={NextLink}
					>
						<CardMedia
							component='img'
							image={article?.article_img?.url}
							alt={article?.article_img?.alt}
							sx={{
								paddingBottom: 2,
								height: { xs: '230px', sm: '400px', md: '250px' },
							}}
						/>
					</Link>
					<Divider
						sx={{
							bgcolor: palette.primary.main,
							borderColor: palette.primary.main,
						}}
					/>
					<CardContent
						sx={{
							paddingLeft: 0,
							height: { xs: '130px', md: '140px' },
						}}
					>
						<Link
							href={getRelativeLink('/artykuly/' + slug)}
							component={NextLink}
							underline='none'
						>
							<Typography
								sx={{
									fontSize: '14px !important',
									lineHeight: '17px !important',
									fontWeight: 400,
									textTransform: 'uppercase',
									color: palette.orange.main,
									fontFamily: typography.h6.fontFamily,
								}}
								gutterBottom
							>
								{article?.article_category?.join(' , ')}
							</Typography>
							<Typography
								sx={{
									fontSize: '18px !important',
									lineHeight: '22px !important',
									fontWeight: '500 !important',
									fontFamily: typography.subtitle1.fontFamily,
								}}
								dangerouslySetInnerHTML={{
									__html: `${article?.post_title ? article.post_title : ''}`,
								}}
							/>
						</Link>
					</CardContent>
					<CardActions sx={{ paddingLeft: 0 }}>
						{article.article_access === 'loggedin' && <Padlock color={palette.primary.main} />}
						{article.article_access === 'subscribers' && <Padlock color={palette.orange.main} />}
						<Link
							href={getRelativeLink('/artykuly/' + slug)}
							component={NextLink}
							color='inherit'
							underline='always'
							sx={{
								fontSize: '16px !important',
								lineHeight: '20px !important',
								fontWeight: '400 !important',
								fontFamily: typography.subtitle2.fontFamily,
								marginLeft: 'auto',
								gap: '10px',
							}}
						>
							<Box
								component='span'
								pr={1}
							>
								Przeczytaj
							</Box>
							<Arrow color='black' />
						</Link>
					</CardActions>
					<Divider
						sx={{
							bgcolor: palette.primary.main,
							borderColor: palette.primary.main,
						}}
					/>
				</Card>
			</Grid>
		</>
	);
};

export default SuggestedArticleTile;
