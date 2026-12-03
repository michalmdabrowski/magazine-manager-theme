import { Box, Grid, Typography, useTheme } from '@mui/material';
import MainButton from '../ui/MainButton';
import VerticalAdverts from '../components/Adverts/VerticalAdverts';
import ArticleTile from '../components/ArticleTile';
import { useRouter } from 'next/router';
import { getRelativeLink } from '@/utils/string-tools';
import Link from 'next/link';

type Props = {
	content: any;
};

const ArticlesList = ({ content }: Props) => {
	const { typography, palette } = useTheme();
	const router = useRouter();
	const posts = content.post ? content.post : content.newest_articles;
	const button = content?.button_more ? content?.button_more : false;
	const buttonUrl = button?.url ? getRelativeLink(button?.url) : '';
	const buttonText = content?.button_text ? content?.button_text : 'Przeczytaj';
	const typeText = content?.type ? content?.type : 'body1';

	return (
		<Grid
			item
			container
			flexDirection={'column'}
			alignItems={'center'}
			mt={'64px'}
		>
			<Grid
				item
				container
				sx={{
					width: { xs: '90%', sm: '94%', md: '95%', lg: '83%' },
				}}
			>
				<Typography
					component={typeText}
					sx={{
						textAlign: typography.h2.textAlign,
						fontSize: { xs: '28px', md: typography.h2.fontSize },
						fontWeight: typography.fontWeightBold,
						textTransform: typography.h2.textTransform,
						fontFamily: typography.h2.fontFamily,
					}}
				>
					{content.title}
				</Typography>
			</Grid>
			<Grid
				item
				container
				flexDirection={{ xs: 'column', lg: 'row' }}
				alignItems={'start'}
				justifyContent={'space-between'}
				wrap={'nowrap'}
				sx={{
					width: { xs: '90%', sm: '94%', md: '95%', lg: '83%' },
				}}
			>
				<Grid
					item
					container
					rowSpacing={10}
					justifyContent={'center'}
					pt={4}
					xs={12}
					lg={8}
				>
					{posts
						? posts.map((article: any) => (
								<ArticleTile
									key={'aricle-' + article.ID}
									article={article}
									buttonText={buttonText}
								/>
							))
						: ''}
					{button && (
						<Box
							sx={{ textAlign: 'center' }}
							pt={5}
							pb={5}
						>
							<Link
								href={buttonUrl}
								target={button?.target}
							>
								<MainButton
									title={button?.title ?? ''}
									color={palette.primary.main}
									borderColor={'primary'}
								/>
							</Link>
						</Box>
					)}
				</Grid>
				<VerticalAdverts content={content.vertical_adverts} />
			</Grid>
		</Grid>
	);
};

export default ArticlesList;
