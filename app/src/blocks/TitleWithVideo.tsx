import { CardMedia, Grid, Typography, useTheme } from '@mui/material';
import slugify from 'slugify';

type Props = {
	content: any;
};

const TitleWithVideo = ({ content }: Props) => {
	const { breakpoints } = useTheme();
	let youtubeLink = '';
	content.video_link ? (youtubeLink = content?.video_link?.replace('watch?v=', 'embed/')) : '';
	content.video_link ? (youtubeLink = youtubeLink.replace('https://youtu.be/', 'https://www.youtube.com/embed/')) : '';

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
				p={'64px 0px 64px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 40px',
					},
				}}
			>
				{content.title_above_section ? (
					<Typography
						variant={'h2'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title_above_section}
					</Typography>
				) : (
					''
				)}
				{content.text && (
					<Typography
						fontSize={'16px'}
						fontWeight={'400'}
						lineHeight={'24px'}
						sx={{ overflowWrap: 'break-word' }}
					>
						{content.text}
					</Typography>
				)}
				{content.video_link ? (
					<CardMedia
						component='iframe'
						src={youtubeLink}
						sx={{
							aspectRatio: '16/9',
							border: 'none',
						}}
					/>
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default TitleWithVideo;
