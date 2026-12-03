import { CardMedia, Grid, useTheme } from '@mui/material';

type Props = {
	content: any;
};

const ArticleVideo = ({ content }: Props) => {
	const { breakpoints } = useTheme();
	let youtubeLink = '';
	content.video_url ? (youtubeLink = content?.video_url?.replace('watch?v=', 'embed/')) : '';
	content.video_url ? (youtubeLink = youtubeLink.replace('https://youtu.be/', 'https://www.youtube.com/embed/')) : '';

	return (
		<Grid
			id={content.id}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				container
				flexDirection={'column'}
				alignItems={'center'}
				my={'30px'}
				sx={{
					[breakpoints.down('lg')]: {
						mx: '26px',
					},
				}}
			>
				{content.video_url && (
					<CardMedia
						component='iframe'
						src={youtubeLink}
						sx={{
							aspectRatio: '16/9',
							border: 'none',
						}}
					/>
				)}
			</Grid>
		</Grid>
	);
};

export default ArticleVideo;
