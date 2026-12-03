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
import { ARTICLES_CATEGORIES } from '@/styles/theme';

type Props = {
	article: any;
	setCurrentCategory?: any;
	buttonText?: string;
};

const ArticleTile = ({ article, setCurrentCategory, buttonText = 'Przeczytaj' }: Props) => {
	const { typography, palette } = useTheme();
	const slug = article.post_name ? article.post_name : article.slug;

	const getDetailsByLabel = (label: string) => {
		for (const key in ARTICLES_CATEGORIES) {
			if (ARTICLES_CATEGORIES.hasOwnProperty(key)) {
				const index = key as keyof typeof ARTICLES_CATEGORIES;
				const category = ARTICLES_CATEGORIES[index];
				if (category.label === label) {
					return {
						key: key,
						label: category.label,
						color: category.color,
					};
				}
			}
		}
		return null;
	};

	return (
		<>
			<Grid
				item
				xs={12}
				md={6}
				pr={{ xs: 0, md: 3 }}
			>
				<Card
					sx={{
						border: 'none',
						boxShadow: 'none',
						backgroundColor: 'inherit',
						height: '100%',
						display: 'flex',
						flexDirection: 'column',
					}}
				>
					<Link
						href={getRelativeLink('/artykuly/' + slug)}
						component={NextLink}
						aria-label={'Link artykułu'}
					>
						<CardMedia
							component='img'
							image={article?.acf?.article_img?.url}
							alt={article?.acf?.article_img?.alt}
							sx={{
								paddingBottom: 2,
								height: { xs: '230px', sm: '400px', md: '250px' },
							}}
						/>
					</Link>
					<Divider />
					<CardContent
						sx={{
							paddingLeft: 0,
							flex: '1 0 auto',
							minHeight: { xs: '130px', md: '145px', lg: '140px' },
							flexBasis: 0,
						}}
					>
						{article?.acf?.article_category?.map((category: any, index: number) => {
							let result = getDetailsByLabel(category);
							let color = result?.color;
							return (
								<Typography
									key={index}
									display={'inline'}
									color={color}
									sx={{
										cursor: 'pointer',
										fontSize: typography.h6.fontSize,
										fontWeight: 400,
										textTransform: typography.h6.textTransform,
										fontFamily: typography.h6.fontFamily,
									}}
									gutterBottom
									onClick={() => {
										setCurrentCategory(result?.key);
									}}
								>
									{category}
									{index + 1 !== article.acf.article_category.length && ', '}
								</Typography>
							);
						})}
						<Link
							href={getRelativeLink('/artykuly/' + slug)}
							component={NextLink}
							underline='none'
						>
							<Typography
								sx={{
									fontSize: typography.subtitle1.fontSize,
									fontWeight: typography.subtitle1.fontWeight,
									fontFamily: typography.subtitle1.fontFamily,
									display: '-webkit-box',
									WebkitLineClamp: { xs: 5, md: 3, xl: 4 },
									WebkitBoxOrient: 'vertical',
									overflow: 'hidden',
									textOverflow: 'ellipsis',
								}}
								dangerouslySetInnerHTML={{
									__html: `${article?.post_title ? article.post_title : article.title?.rendered}`,
								}}
							/>
						</Link>
					</CardContent>
					<CardActions sx={{ paddingLeft: 0, flex: '0 0 0%', flexBasis: '0!important' }}>
						{article.acf?.article_access === 'loggedin' && <Padlock color={palette.primary.main} />}
						{article.acf?.article_access === 'subscribers' && <Padlock color={palette.orange.main} />}
						<Link
							href={getRelativeLink('/artykuly/' + slug)}
							component={NextLink}
							color='inherit'
							underline='always'
							sx={{
								fontSize: typography.subtitle2.fontSize,
								fontWeight: typography.subtitle2.fontWeight,
								fontFamily: typography.subtitle2.fontFamily,
								marginLeft: 'auto',
								gap: '10px',
							}}
						>
							<Box
								component='span'
								pr={1}
							>
								{buttonText}
							</Box>
							<Arrow color='black' />
						</Link>
					</CardActions>
					<Divider />
				</Card>
			</Grid>
		</>
	);
};

export default ArticleTile;
