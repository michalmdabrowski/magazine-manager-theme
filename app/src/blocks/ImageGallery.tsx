import { Box, Button, Grid, Typography, useTheme } from '@mui/material';
import { useState } from 'react';
import CloseIcon from '@/ui/icons/CloseIcon';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';

type Props = {
	content: any;
};

const ImageGallery = ({ content }: Props) => {
	const { breakpoints, palette } = useTheme();
	const gallery = content.gallery;
	const [active, setActive] = useState(false);
	const [currentImage, setCurrentImage] = useState(-1);

	return (
		<Grid
			id={content.id}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				flexDirection={'column'}
				display={'flex'}
				m={'40px 0 40px'}
				gap={'40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				{content.header && <Typography variant={'h5'}>{content.header}</Typography>}
				<Box
					display={'grid'}
					gap={'32px'}
					gridTemplateColumns={'repeat(auto-fill, minmax(300px, 1fr))'}
					justifyItems={'center'}
				>
					{content.gallery &&
						gallery.map((image: any, index: any) => {
							return (
								<Box
									key={index}
									flexBasis={'20%'}
								>
									<Box
										position={currentImage !== index ? 'static' : 'fixed'}
										height={currentImage !== index ? '200px' : '65%'}
										maxWidth={currentImage !== index ? '450px' : 'auto'}
										top={'0'}
										right={'0'}
										bottom={'0'}
										left={'0'}
										m={currentImage !== index ? '0' : 'auto'}
										zIndex={currentImage !== index ? '0' : '2'}
										component={'img'}
										alt={'gallery-' + index}
										src={image.url}
										sx={{
											aspectRatio: `${currentImage !== index ? '1920/1080' : 'auto'}`,
											maxWidth: `${currentImage !== index ? '300px' : '80vw'}`,
											transition: 'transform 0.15s ease-in-out, filter 0.15s ease-in-out',
											'&:hover': {
												filter: `${currentImage !== index ? 'grayscale(50%)' : 'grayscale(0%)'}`,
												transform: `${currentImage !== index ? 'scale(101%)' : 'scale(100%)'}`,
												cursor: 'pointer',
											},
											[breakpoints.down('lg')]: {
												'&': {
													objectFit: `${currentImage !== index ? 'fill' : 'contain'}`,
												},
											},
											[breakpoints.down('md')]: {
												'&': {
													height: `${currentImage !== index ? '200px' : '65%'}`,
													maxWidth: '70vw',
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
						})}
					<Button
						sx={{
							zIndex: '200',
							display: `${active ? 'flex' : 'none'}`,
							width: '80px',
							height: '80px',
							position: 'fixed',
							bgcolor: `${palette.primary.light}`,
							right: '10px',
							top: '100px',
							'&:hover': {
								bgcolor: 'transparent',
							},
							'& *': {
								fill: `${palette.primary.main}`,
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
									bgcolor: 'transparent',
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
									bgcolor: 'transparent',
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

export default ImageGallery;
