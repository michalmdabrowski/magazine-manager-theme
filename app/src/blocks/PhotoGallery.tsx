import { Box, Button, Grid, Typography, useTheme } from '@mui/material';
import { useState } from 'react';
import CloseIcon from '@/ui/icons/CloseIcon';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import ButtonLine from '@/ui/icons/ButtonLine';
import slugify from 'slugify';

type Props = {
	content: any;
};

const PhotoGallery = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	const gallery = content.gallery;
	const [active, setActive] = useState(false);
	const [currentImage, setCurrentImage] = useState(-1);
	const [imagesToShow, setImagesToShow] = useState(9);

	const handleClick = () => {
		imagesToShow < gallery.length ? setImagesToShow(imagesToShow + 9) : setImagesToShow(imagesToShow);
	};

	const images = [];
	if (gallery) {
		for (let i = 0; i < imagesToShow; i++) {
			images.push(gallery[i]);
		}
	}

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
				flexDirection={'column'}
				display={'flex'}
				m={'40px 0 40px'}
				gap={'32px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				{content.title_above_section ? (
					<Typography
						variant={'h1'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title_above_section}
					</Typography>
				) : (
					''
				)}
				<Box
					width={'100%'}
					display={'flex'}
					flexWrap={'wrap'}
					gap={'8px'}
					rowGap={'32px'}
					justifyContent={'space-between'}
				>
					{content.gallery
						? images.map((image: any, index: number) => {
								return (
									<Box
										display={image ? 'flex' : 'none'}
										key={index}
										width={'30%'}
										sx={{
											aspectRatio: `1920/1080`,
											[breakpoints.down('sm')]: {
												width: '45%',
											},
										}}
									>
										<Box
											position={'static'}
											height={'100%'}
											maxWidth={'100%'}
											top={'0'}
											right={'0'}
											bottom={'0'}
											left={'0'}
											m={'0'}
											zIndex={'0'}
											component={'img'}
											alt={image ? image.alt : ''}
											src={image ? image.url : ''}
											sx={{
												aspectRatio: `1920/1080`,
												transition: 'transform 0.15s ease-in-out, filter 0.15s ease-in-out',
												'&:hover': {
													filter: `grayscale(50%)`,
													transform: `scale(101%)`,
													cursor: 'pointer',
												},
												[breakpoints.down('lg')]: {
													'&': {
														objectFit: `fill`,
													},
												},
												[breakpoints.down('md')]: {
													'&': {
														height: `100%`,
													},
												},
											}}
											onClick={() => {
												setActive(true);
												setCurrentImage(index);
											}}
										/>
									</Box>
								);
							})
						: ''}
					<Box
						width={'100%'}
						display={'flex'}
						justifyContent={'center'}
						mt={'16px'}
					>
						<Button
							sx={{
								display: `${imagesToShow >= gallery.length ? 'none' : 'flex'}`,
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
								fontFamily: typography.body1.fontFamily,
								'&:hover': {
									borderColor: 'secondary.main',
									bgcolor: 'transparent',
								},
								transition: 'all .15s ease-in-out',
							}}
							onClick={handleClick}
						>
							<ButtonLine />
							Zobacz wiecej zdjęć
						</Button>
					</Box>
					<Box
						display={currentImage !== -1 ? 'block' : 'none'}
						position={'fixed'}
						height={'65%'}
						maxWidth={'auto'}
						top={'0'}
						right={'0'}
						bottom={'0'}
						left={'0'}
						m={'auto'}
						zIndex={'2'}
						component={'img'}
						alt={currentImage >= 0 ? content.gallery[currentImage].alt : ''}
						src={currentImage >= 0 ? content.gallery[currentImage].url : ''}
						sx={{
							aspectRatio: `auto`,
							maxWidth: { xs: '70vw', lg: '85vw' },
							transition: 'transform 0.15s ease-in-out, filter 0.15s ease-in-out',
							'&:hover': {
								filter: `grayscale(0%)`,
								transform: `scale(100%)`,
								cursor: 'pointer',
							},
							[breakpoints.down('lg')]: {
								'&': {
									objectFit: `contain`,
								},
							},
						}}
					/>
					<Button
						sx={{
							zIndex: '2',
							display: `${active ? 'flex' : 'none'}`,
							width: '80px',
							height: '80px',
							position: 'fixed',
							bgcolor: `${palette.primary.light}`,
							right: '10px',
							top: '80px',
							'&:hover': {
								bgcolor: 'transparent',
								'& path': {
									stroke: palette.primary.light,
								},
							},
							'& *': {
								stroke: `${palette.primary.main}`,
							},
							[breakpoints.down('lg')]: {
								'&': {
									top: '80px',
									right: '0',
									transform: 'scale(75%)',
								},
							},
							[breakpoints.down('md')]: {
								'&': {
									transform: 'scale(60%)',
								},
							},
						}}
						onClick={() => {
							setActive(false);
							setCurrentImage(-1);
						}}
					>
						<CloseIcon />
					</Button>
					<Button
						sx={{
							zIndex: '2',
							display: `${active ? 'flex' : 'none'}`,
							width: '80px',
							height: '80px',
							position: 'fixed',
							bgcolor: `${palette.primary.light}`,
							left: '10px',
							top: '0',
							bottom: '0',
							margin: 'auto',
							'&:hover': {
								bgcolor: 'transparent',
								'& path': {
									stroke: palette.primary.light,
									fill: palette.primary.light,
								},
							},
							'& *': {
								fill: `${palette.primary.main}`,
							},
							[breakpoints.down('lg')]: {
								'&': {
									left: '0px',
									transform: 'scale(75%)',
								},
							},
							[breakpoints.down('md')]: {
								'&': {
									transform: 'scale(60%)',
								},
							},
							[breakpoints.down('sm')]: {
								'&': {
									bgcolor: '#aaaaaa45',
								},
								'& *': {
									fill: `${palette.primary.light}`,
								},
							},
						}}
						onClick={() => {
							currentImage !== 0 ? setCurrentImage(currentImage - 1) : setCurrentImage(0);
						}}
					>
						<ArrowLeft />
					</Button>
					<Button
						sx={{
							zIndex: '2',
							display: `${active ? 'flex' : 'none'}`,
							width: '80px',
							height: '80px',
							position: 'fixed',
							bgcolor: `${palette.primary.light}`,
							right: '10px',
							top: '0',
							bottom: '0',
							margin: 'auto',
							'&:hover': {
								bgcolor: 'transparent',
								'& path': {
									stroke: palette.primary.light,
									fill: palette.primary.light,
								},
							},
							'& *': {
								fill: `${palette.primary.main}`,
							},
							[breakpoints.down('lg')]: {
								'&': {
									right: '0px',
									transform: 'scale(75%)',
								},
							},
							[breakpoints.down('md')]: {
								'&': {
									transform: 'scale(60%)',
								},
							},
							[breakpoints.down('sm')]: {
								'&': {
									bgcolor: '#aaaaaa45',
								},
								'& *': {
									fill: `${palette.primary.light}`,
								},
							},
						}}
						onClick={() => {
							currentImage !== gallery.length - 1
								? setCurrentImage(currentImage + 1)
								: setCurrentImage(gallery.length - 1);
						}}
					>
						<ArrowRight />
					</Button>
					<Box
						display={active ? 'block' : 'none'}
						zIndex={1}
						width={'100vw'}
						height={'100vh'}
						position={'fixed'}
						left={0}
						top={0}
						bgcolor={'#000000cc'}
						sx={{
							backdropFilter: 'blur(5px)',
						}}
						onClick={() => {
							setActive(false);
							setCurrentImage(-1);
						}}
					/>
				</Box>
			</Grid>
		</Grid>
	);
};

export default PhotoGallery;
