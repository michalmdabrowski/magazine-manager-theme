import { Grid, Typography, useTheme, CardMedia } from '@mui/material';
import { useContext } from 'react';
import AuthContext from '@/store/auth-context';
import VideoSubscriberBlocked from '@/blocks/VideoSubscriberBlocked';
import slugify from 'slugify';

type Props = {
	content: any;
};

const VideoForSubscribers = ({ content }: Props) => {
	const { subscription, token, isLoggedIn } = useContext(AuthContext);
	const { breakpoints, palette } = useTheme();
	let youtubeLink = '';
	content.video_link ? (youtubeLink = content?.video_link?.replace('watch?v=', 'embed/')) : '';
	content.video_link ? (youtubeLink = youtubeLink.replace('https://youtu.be/', 'https://www.youtube.com/embed/')) : '';

	return (content.available_for === 'subscribers' && !!subscription && subscription.validSubscription) ||
		(content.available_for === 'registered' && token && isLoggedIn()) ||
		content.available_for === 'all' ? (
		<Grid
			id={slugify(content.title)}
			container
			justifyContent={'center'}
			bgcolor={palette.secondary.light}
		>
			<Grid
				item
				xs={12}
				lg={10}
				p={'64px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '64px 26px 40px',
					},
				}}
			>
				{content.title && (
					<Typography
						fontSize={'36px'}
						fontWeight={'500'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title}
					</Typography>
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
				{content.video_link && (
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
	) : (
		<VideoSubscriberBlocked content={content} />
	);
};

export default VideoForSubscribers;
