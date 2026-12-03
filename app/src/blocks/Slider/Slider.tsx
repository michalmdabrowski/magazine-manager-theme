import React, { useCallback, useEffect, useRef, useState } from 'react';
import SliderArticles from './SliderArticles';
import SliderEvents from './SliderEvents';
import { Box, Button, Divider, useMediaQuery, useTheme } from '@mui/material';
import useMultiStep from '@/hooks/useMultiStep';
import PaginationSlide from '@/ui/PaginationSlide';
import { AngleDownIcon } from '@/ui/icons/AngleDownIcon';
import { EmblaOptionsType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import theme from '@/styles/theme';

type Props = {
	content: any;
};

const Slider = ({ content }: Props) => {
	const options: EmblaOptionsType = { loop: true };
	const { breakpoints, palette } = useTheme();
	const ref: any = useRef();
	const plugins = content.autoplay_slider
		? [Autoplay({ delay: content.slider_time ? +content.slider_time : 5000 })]
		: [];
	const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [paginationVisible, setPaginationVisible] = useState(false);
	const onlyMobile = useMediaQuery(theme.breakpoints.down('md'));
	const combinedSliderArticles = onlyMobile
		? [...content.slider_article, ...content.slider_articles]
		: [...content.slider_articles];

	useEffect(() => {
		const autoplay = emblaApi?.plugins()?.autoplay;
		if (!autoplay) return;
	}, []);

	useEffect(() => {
		if (emblaApi) {
			emblaApi.on('select', () => {
				setCurrentIndex(emblaApi.selectedScrollSnap());
			});
		}
	}, [emblaApi]);

	const resetAutoplay = useCallback(() => {
		if (emblaApi) {
			const autoplay = emblaApi.plugins().autoplay;
			if (autoplay) {
				autoplay.stop();
				autoplay.play();
			}
		}
	}, [emblaApi]);

	const url = content.slider_variant;

	const styles = {
		photoContainer: {
			width: '100%',
			height: 'auto',
			boxShadow: 'inset 0 0 0 1000px rgba(0, 0, 0, 0.4)',
			backgroundSize: 'cover',
			backgroundPosition: 'center',
			backgroundImage: `url(${content.full_slider_img.url}`,
		},
		overlay: {
			backgroundColor: 'rgba(0, 0, 0, 0.6)',
		},
		photo: {
			backgroundColor: 'black',
		},
	};

	const { steps, currentStepIndex, step, back, next, changePage } = useMultiStep(
		content.slider_articles &&
			content.slider_articles.map((articleEvent: any, i: number) => (
				<SliderEvents
					articleEvent={articleEvent}
					key={i}
					url={url}
				/>
			)),
	);

	const handleClick = () => {
		Math.abs(ref.current.scrollHeight - (ref.current.scrollTop + ref.current.clientHeight)) <= 1 !== true
			? ref?.current?.scrollBy({ top: 338, behavior: 'smooth' })
			: ref?.current?.scrollTo({ top: 0, behavior: 'smooth' });
	};

	const onPrevButtonClick = useCallback(() => {
		if (!emblaApi) return;
		emblaApi.scrollPrev();
		resetAutoplay();
	}, [emblaApi, resetAutoplay]);

	const onNextButtonClick = useCallback(() => {
		if (!emblaApi) return;
		emblaApi.scrollNext();
		resetAutoplay();
	}, [emblaApi, resetAutoplay]);

	return (
		<Box
			position='relative'
			style={
				content.slider_variant === 'common_picture'
					? styles.photoContainer
					: content.slider_variant === 'common_video'
						? styles.overlay
						: styles.photo
			}
			id={'banner'}
		>
			<video
				id={'background-video'}
				playsInline
				style={{
					position: 'absolute',
					top: '0',
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					overflow: 'hidden',
					zIndex: '-1',
				}}
				loop
				autoPlay
				muted
				src={content.slider_variant === 'common_video' ? content.full_slider_video.url : ''}
			>
				<source
					src={content.slider_variant === 'common_video' ? content.full_slider_video.url : ''}
					type='video/mp4'
				/>
				<source
					src={content.slider_variant === 'common_video' ? content.full_slider_video.url : ''}
					type='video/mp4v-es'
				/>
				<source
					src={content.slider_variant === 'common_video' ? content.full_slider_video.url : ''}
					type='video/ogg'
				/>
			</video>
			<Box
				sx={{
					mt: { xs: '-68px', sm: '-75px', md: '-84px', lg: '-96px' },
					height: { xs: '68px', sm: '75px', md: '84px', lg: '96px' },
				}}
			/>
			<Divider
				sx={{
					backgroundColor: palette.primary.light,
				}}
			/>
			<Box
				display='flex'
				sx={{
					flexDirection: { xs: 'column', md: 'row' },
					backgroundColor: content.slider_variant === 'indvidual' ? palette.primary.light : 'transparent',
					borderBottom: `1px solid ${palette.customColors.grey}99`,
				}}
			>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						width: { xs: '100%', md: '40%' },
						height: '100%',
						order: { xs: 2, md: 1 },
						[theme.breakpoints.down('md')]: {
							display: 'none',
						},
					}}
				>
					<Box
						ref={ref}
						sx={{
							height: '654px',
							overflow: 'hidden',
						}}
					>
						{content.slider_article.map((article: any, i: number) => (
							<SliderArticles
								article={article}
								key={i}
								url={url}
							/>
						))}
					</Box>
					<Divider
						sx={{
							backgroundColor: palette.primary.light,
						}}
					/>
					<Button
						aria-label={'Strzałka w dół'}
						fullWidth
						onClick={handleClick}
						sx={{
							display: 'flex',
							height: '100px',
							'& path': {
								fill: content.slider_variant === 'indvidual' ? 'black' : palette.primary.light,
							},
						}}
					>
						<AngleDownIcon />
					</Button>
				</Box>
				<Divider
					orientation='vertical'
					flexItem
					sx={{
						backgroundColor: palette.primary.light,
						order: { xs: 2, md: 1 },
					}}
				/>
				<Box
					pb={3}
					sx={{
						width: { xs: '100%', md: '70%' },
						height: '754px',
						order: { xs: 1, md: 2 },
						backgroundColor: content.slider_variant === 'indvidual' ? palette.primary.light : 'transparent',
						position: 'relative',
					}}
				>
					<Box
						className='embla'
						sx={{
							width: '100%',
							height: '754px',
						}}
					>
						<Box
							className='embla__viewport'
							ref={emblaRef}
							sx={{ overflow: 'hidden' }}
						>
							<Box
								className='embla__container'
								sx={{
									backfaceVisibility: 'hidden',
									display: 'flex',
									touchAction: 'pan-y pinch-zoom',
								}}
							>
								{combinedSliderArticles.map((articleEvent: any, i: number) => (
									<SliderEvents
										articleEvent={articleEvent}
										key={i}
										url={url}
										onVideoStop={() => {
											if (emblaApi) {
												const autoplay = emblaApi.plugins().autoplay;
												if (autoplay) {
													if (autoplay) autoplay.stop();
													setPaginationVisible(true);
												}
											}
										}}
										onVideoPlay={() => {
											if (emblaApi) {
												const autoplay = emblaApi.plugins().autoplay;
												if (autoplay) {
													if (autoplay) autoplay.play();
													setPaginationVisible(false);
												}
											}
										}}
										visible={paginationVisible}
									/>
								))}
							</Box>
						</Box>
					</Box>
					<Box
						px={4}
						display='flex'
						sx={{
							position: 'absolute',
							bottom: '45px',
							justifyContent: { xs: 'right', md: 'left' },
							'& *': {
								color: palette.primary.light,
							},
							zIndex: paginationVisible ? '-1' : '1',
						}}
					>
						<PaginationSlide
							steps={combinedSliderArticles}
							currentStepIndex={currentIndex}
							back={onPrevButtonClick}
							next={onNextButtonClick}
							changePage={(index) => {
								if (emblaApi) {
									resetAutoplay();
									emblaApi.scrollTo(index);
								}
							}}
							isBanner={true}
							resetAutoplay={resetAutoplay}
							visible={paginationVisible}
							noMarginBottom={true}
						/>
					</Box>
				</Box>
				<Divider
					sx={{
						backgroundColor: palette.primary.light,
						order: { xs: 1, md: 2 },
					}}
				/>
			</Box>
		</Box>
	);
};

export default Slider;
