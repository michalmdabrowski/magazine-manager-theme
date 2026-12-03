import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getRelativeLink } from '@/utils/string-tools';
import { Box, Button, FormControl, InputAdornment, TextField, Typography, useTheme } from '@mui/material';
import MainButton from '../../ui/MainButton';
import SearchIcon from '@mui/icons-material/Search';
import SouthEastIcon from '@mui/icons-material/SouthEast';
import YouTube from 'react-youtube';

const SliderEvents = ({ articleEvent, url, onVideoStop, onVideoPlay, visible }: any) => {
	const { typography, palette } = useTheme();
	const [value, setValue] = useState<string>('');
	const router = useRouter();

	const handleKeyDown = (e: any) => {
		if (e.key === 'Enter') {
			router.push(`/wyszukiwanie?s=${value}`);
		}
	};

	const handleSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		if (value) {
			router.push(`/wyszukiwanie?s=${value}`);
		}
	};

	let urlEvent = '';
	let youtubeUrl = '';

	if (articleEvent.slider_article_img) {
		urlEvent = url === 'indvidual' ? articleEvent.slider_article_img.url : '';
		youtubeUrl = articleEvent.youtube;
	} else if (articleEvent.slider_img) {
		urlEvent = url === 'indvidual' ? articleEvent.slider_img.url : '';
	}

	const getYouTubeEmbedUrl = (url: string) => {
		const videoId = url.split('v=')[1];
		const ampersandPosition = videoId.indexOf('&');
		return ampersandPosition !== -1 ? videoId.substring(0, ampersandPosition) : videoId;
	};

	const onPlayerStateChange = (event: any) => {
		if (event.data === 1 || event.data === 0) {
			onVideoStop();
		} else {
			onVideoPlay();
		}
	};

	return (
		<Box
			sx={{
				width: '100%',
				height: '754px',
				boxShadow: urlEvent ? 'inset 0 0 0 1000px rgba(0, 0, 0, 0.4)' : '',
				backgroundImage: `url(${urlEvent})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				flex: '0 0 100%',
				minWidth: 0,
				position: 'relative',
			}}
			className='embla__slide'
		>
			{youtubeUrl ? (
				// @ts-ignore
				<YouTube
					videoId={getYouTubeEmbedUrl(youtubeUrl)}
					opts={{
						width: '100%',
						height: '100%',
						playerVars: {
							autoplay: 0,
						},
					}}
					style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: visible ? 100 : 1 }}
					onStateChange={onPlayerStateChange}
					onEnd={onPlayerStateChange}
				/>
			) : null}
			<FormControl sx={{ width: '100%', padding: '15px 0px' }}>
				<TextField
					// type="Search"
					variant='standard'
					autoComplete='off'
					placeholder='Wyszukaj artykuł, wydarzenie lub prenumeratę'
					value={value}
					onChange={(e) => setValue(e.target.value)}
					onKeyDown={handleKeyDown}
					sx={{
						color: 'white',
						'& .MuiInputLabel-root': { color: 'white' },
						borderBottom: '1px solid white',
						input: { color: 'white', paddingBottom: '15px' },
						fontSize: typography.h6.fontSize,
					}}
					InputProps={{
						disableUnderline: true,
						startAdornment: (
							<InputAdornment
								position='start'
								sx={{
									color: 'white',
									marginLeft: { xs: '20px', md: '14px' },
									paddingBottom: '15px',
								}}
							>
								<SearchIcon />
							</InputAdornment>
						),
						endAdornment: (
							<InputAdornment
								position='end'
								sx={{ color: 'white', paddingBottom: '15px', paddingRight: '15px' }}
							>
								<Button
									aria-label={'Szukaj'}
									onClick={handleSearch}
									sx={{ color: 'white', padding: '0px 0px' }}
								>
									<SouthEastIcon />
								</Button>
							</InputAdornment>
						),
					}}
				/>
			</FormControl>
			<Box
				px={4}
				sx={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'end',
					height: 'calc(100% - 100px)',
					paddingBottom: '150px',
				}}
			>
				<Typography
					sx={{
						textAlign: typography.h2.textAlign,
						fontWeight: 600,
						textTransform: typography.h2.textTransform,
						fontFamily: typography.h2.fontFamily,
						color: palette.primary.light,
						paddingBottom: '16px',
						fontSize: { xs: '30px', md: '48px' },
						zIndex: visible ? -1 : 100,
						pointerEvents: visible ? 'auto' : 'none',
					}}
				>
					{articleEvent.slider_heading ? articleEvent.slider_heading : null}
					{articleEvent.slider_ariticle_title ? articleEvent.slider_ariticle_title : null}
				</Typography>
				<Typography
					sx={{
						paddingBottom: { xs: '5px', sm: '24px' },
						fontSize: { xs: typography.subtitle2.fontSize, md: '24px' },
						fontWeight: typography.subtitle2.fontWeight,
						textAlign: typography.h6.textAlign,
						fontFamily: typography.subtitle2.fontFamily,
						color: palette.primary.light,
						maxWidth: { xs: '85%', sm: '75%', md: '85%' },
						height: { xs: '125px', sm: '95px', md: '140px', lg: '95px' },
						zIndex: visible ? -1 : 100,
						pointerEvents: visible ? 'auto' : 'none',
					}}
				>
					{articleEvent.slider_desc ? articleEvent.slider_desc : null}
					{articleEvent.slider_article_desc ? articleEvent.slider_article_desc : null}
				</Typography>
				<Box
					textAlign='left'
					sx={{
						visibility: visible ? 'hidden' : 'visible',
						zIndex: visible ? -1 : 100,
					}}
				>
					{articleEvent.slider_article_button_more && articleEvent.slider_article_button_more[0] && (
						<MainButton
							title={articleEvent.slider_article_button_more[0]?.slider_button_more}
							color={palette.primary.light}
							borderColor={palette.primary.light}
							onClick={() => {
								window.open(getRelativeLink(articleEvent.slider_article_button_more[0].slider_article_link.url));
							}}
						/>
					)}
					{articleEvent.slider_link && (
						<MainButton
							title={articleEvent.slider_link.title}
							color={palette.primary.light}
							borderColor={palette.primary.light}
							onClick={() => {
								window.open(getRelativeLink(articleEvent.slider_link.url));
							}}
						/>
					)}
				</Box>
			</Box>
		</Box>
	);
};

export default SliderEvents;
