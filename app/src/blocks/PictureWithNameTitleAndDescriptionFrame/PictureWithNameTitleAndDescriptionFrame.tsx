import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { Box, Button, Divider, Grid, TextField, Typography, useTheme } from '@mui/material';
import { useEffect, useId, useState } from 'react';
import PictureWithNameTitleAndDescriptionFrameTile from './PictureWithNameTitleAndDescriptionFrameTile';
import { cleanUpHtml } from '@/utils/string-tools';
import slugify from 'slugify';

type Props = {
	content: any;
};

const PictureWithNameTitleAndDescriptionFrame = ({ content }: Props) => {
	const { breakpoints, palette } = useTheme();
	const [currentPage, setCurrentPage] = useState(0);
	const [active, setActive] = useState(false);
	const [currentTile, setCurrentTile] = useState(-1);
	const [inputPageValue, setInputPageValue] = useState('');
	const [curPages, setCurPages] = useState(1);
	const [inputValue, setInputValue] = useState('');
	const id = slugify(content.title ? content.title : useId());
	const [currPages, setCurrPages] = useState([]);
	let page: any[] = [];
	let pages: any[] = [];
	let count = 0;

	useEffect(() => {
		const startIndex = (curPages - 1) * 4;
		const endIndex = startIndex + 4;
		let arrPages = content.tiles.slice(startIndex, endIndex);

		setCurrPages(content.tiles);
	}, [curPages]);

	{
		content.tiles
			? active
				? content.tiles.forEach((tile: any, index: number) => {
						page.push(tile);
						if (index + 1 === content.tiles.length) {
							pages.push(page);
							page = [];
						}
					})
				: content.tiles.forEach((tile: any, index: number) => {
						count++;
						page.push(tile);
						pages.push(page);
					})
			: '';
	}

	if (currentPage >= pages.length) {
		setCurrentPage(pages.length - 1);
	}

	const scrollToTopOfSection = () => {
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	};

	return (
		<Grid
			id={id}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				p={'64px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'32px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '64px 26px 40px',
					},
				}}
			>
				{content.title_above_section && (
					<Typography
						variant={'h1'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title_above_section}
					</Typography>
				)}
				<Grid
					display={active ? 'block' : 'grid'}
					gridTemplateColumns={'repeat(4, 1fr)'}
					width={'100%'}
					gap={'23px'}
					sx={{
						'&:after': {
							display: `${
								currentPage === pages.length - 1 ? (pages[pages.length - 1].length < 3 ? 'block' : 'none') : 'none'
							}`,
							content: "''",
							width: '272px',
							height: '1px',
						},
						[breakpoints.down('md')]: {
							justifyItems: 'center',
							gridTemplateColumns: '1fr',
						},
					}}
				>
					{currPages
						? !active
							? currPages.map((tile: any, index: number) => {
									const clean: any = cleanUpHtml(tile.description ? tile.description : '');
									return (
										<PictureWithNameTitleAndDescriptionFrameTile
											key={index}
											tile={tile}
											index={index}
											active={active}
											currentTile={currentTile}
											description={clean}
											isFrame={content?.display_frame_image}
											handleClick={() => {
												setActive(!active);
												setCurrentTile(curPages * 4 - 4 + index);
												scrollToTopOfSection();
											}}
										/>
									);
								})
							: content.tiles.map((tile: any, index: number) => {
									const clean: any = cleanUpHtml(tile.description ? tile.description : '');
									return (
										<PictureWithNameTitleAndDescriptionFrameTile
											key={index}
											tile={tile}
											index={index}
											active={active}
											currentTile={currentTile}
											description={clean}
											isFrame={content?.display_frame_image}
											handleClick={() => {
												setActive(!active);
												setCurrentTile(curPages * 4 - 4 + index);
												scrollToTopOfSection();
											}}
										/>
									);
								})
						: ''}
				</Grid>
				{active && (
					<Box
						display={'flex'}
						justifyContent={'flex-end'}
						width={'100%'}
						mt={'40px'}
					>
						<Box
							display={'flex'}
							flexDirection={'column'}
							alignItems={'flex-start'}
							gap={'13px'}
						>
							<Divider
								flexItem
								sx={{
									borderBottomWidth: 1,
									backgroundColor: 'customColors.grey',
								}}
							/>
							<Box
								display={'flex'}
								justifyContent={'space-between'}
								alignItems={'center'}
								gap={'111px'}
								sx={{
									[breakpoints.down('sm')]: {
										gap: '50px',
									},
								}}
							>
								<Box
									display={'flex'}
									alignItems={'flex-start'}
									gap={'24px'}
									sx={{
										'& *': {
											cursor: 'pointer',
										},
										[breakpoints.down('sm')]: {
											gap: '5px',
										},
									}}
								>
									<Button
										sx={{
											borderRadius: '0',
											width: '48px',
											height: '64px',
											'& * path': {
												fill: `${palette.primary.main}`,
											},
										}}
										onClick={() => {
											active
												? currentTile !== 0
													? setCurrentTile(currentTile - 1)
													: setCurrentTile(currentTile)
												: currentPage !== 0
													? setCurrentPage(currentPage - 1)
													: setCurrentPage(currentPage);
											setInputValue('');
											setCurPages(Math.ceil(currentTile / 4) > 0 ? Math.ceil(currentTile / 4) : 1);
										}}
									>
										<ArrowLeft />
									</Button>
									<Box
										width={'64px'}
										height={'64px'}
									>
										<TextField
											id='standard-number'
											type='number'
											inputProps={{
												maxLength: 3,
												inputMode: 'numeric',
												pattern: '[0-9]*',
												min: '0',
											}}
											variant='standard'
											placeholder={`${currentPage + 1}`}
											value={inputValue}
											sx={{
												height: '64px',
												width: '64px',
												'& input': {
													height: '64px',
													cursor: 'text',
													p: '0',
													textAlign: 'center',
													fontSize: '24px',
												},
												'& input::-webkit-outer-spin-button,input::-webkit-inner-spin-button': {
													appearance: 'none',
													m: '0',
													p: '0',
												},
											}}
											onChange={(e: any) => {
												let value: number = e.target.value;

												if (isNaN(value)) {
													setCurrentPage(0);
													setInputValue('');
												} else if (+value > pages[0].length) {
													value = pages.length;
													setInputValue(`${value}`);
												} else if (+value <= 1) {
													setCurrentPage(0);
													setInputValue('1');
													e.target.value = '';
												}

												if (+value > 0 && +value <= pages[0].length) {
													setCurrentPage(+value - 1);
													setCurrentTile(+value - 1);
												} else {
													setCurrentPage(0);
													setCurrentTile(0);
													setInputValue('');
												}
												setInputValue(`${value}`);
											}}
										/>
									</Box>
									<Button
										sx={{
											borderRadius: '0',
											width: '48px',
											height: '64px',
											'& * path': {
												fill: `${palette.primary.main}`,
											},
										}}
										onClick={() => {
											active
												? currentTile + 1 !== content.tiles.length
													? setCurrentTile(currentTile + 1)
													: setCurrentTile(currentTile)
												: currentPage + 1 !== pages.length
													? setCurrentPage(currentPage + 1)
													: setCurrentPage(currentPage);
											setInputValue('');
											setCurPages(Math.ceil(currentTile / 4) > 0 ? Math.ceil(currentTile / 4) : 1);
										}}
									>
										<ArrowRight />
									</Button>
								</Box>
								<Box
									display={'flex'}
									alignItems={'center'}
									p={'0px'}
								>
									<Typography
										letterSpacing={'2px'}
										sx={{
											fontWeight: '500',
											fontSize: '20px !important',
											lineHeight: '24px',
											textTransform: 'uppercase',
											color: 'primary.main',
										}}
									>
										{content.tiles
											? active
												? currentTile + 1 >= 10
													? currentTile + 1
													: `0${currentTile + 1}`
												: currentPage + 1 >= 10
													? currentPage + 1
													: `0${currentPage + 1}`
											: '01'}
									</Typography>
									<Typography
										fontSize={'26px !important'}
										letterSpacing={'2px'}
										fontWeight={'200'}
										sx={{
											transform: 'translateY(1px)',
										}}
									>
										/
									</Typography>
									<Typography
										sx={{
											fontWeight: '500',
											fontSize: '14px !important',
											lineHeight: '17px',
											textTransform: 'uppercase',
											color: 'primary.main',
										}}
									>
										{pages
											? active
												? content.tiles.length >= 10
													? content.tiles.length
													: `0${content.tiles.length}`
												: pages.length >= 10
													? pages.length
													: `0${pages.length}`
											: '01'}
									</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
				)}
				{/*{!active && (*/}
				{/*	<Box*/}
				{/*		display={'flex'}*/}
				{/*		justifyContent={'flex-end'}*/}
				{/*		width={'100%'}*/}
				{/*		mt={'40px'}*/}
				{/*	>*/}
				{/*		<Box*/}
				{/*			display={'flex'}*/}
				{/*			flexDirection={'column'}*/}
				{/*			alignItems={'flex-start'}*/}
				{/*			gap={'13px'}*/}
				{/*		>*/}
				{/*			<Divider*/}
				{/*				flexItem*/}
				{/*				sx={{*/}
				{/*					borderBottomWidth: 1,*/}
				{/*					backgroundColor: 'customColors.grey',*/}
				{/*				}}*/}
				{/*			/>*/}
				{/*			<Box*/}
				{/*				display={'flex'}*/}
				{/*				justifyContent={'space-between'}*/}
				{/*				alignItems={'center'}*/}
				{/*				gap={'111px'}*/}
				{/*				sx={{*/}
				{/*					[breakpoints.down('sm')]: {*/}
				{/*						gap: '50px',*/}
				{/*					},*/}
				{/*				}}*/}
				{/*			>*/}
				{/*				<Box*/}
				{/*					display={'flex'}*/}
				{/*					alignItems={'flex-start'}*/}
				{/*					gap={'24px'}*/}
				{/*					sx={{*/}
				{/*						'& *': {*/}
				{/*							cursor: 'pointer',*/}
				{/*						},*/}
				{/*						[breakpoints.down('sm')]: {*/}
				{/*							gap: '5px',*/}
				{/*						},*/}
				{/*					}}*/}
				{/*				>*/}
				{/*					<Button*/}
				{/*						sx={{*/}
				{/*							borderRadius: '0',*/}
				{/*							width: '48px',*/}
				{/*							height: '64px',*/}
				{/*							'& * path': {*/}
				{/*								fill: `${palette.primary.main}`,*/}
				{/*							},*/}
				{/*						}}*/}
				{/*						onClick={() => {*/}
				{/*							curPages > 1 ? setCurPages(curPages - 1) : setCurPages(curPages);*/}
				{/*						}}*/}
				{/*					>*/}
				{/*						<ArrowLeft />*/}
				{/*					</Button>*/}
				{/*					<Box*/}
				{/*						width={'64px'}*/}
				{/*						height={'64px'}*/}
				{/*					>*/}
				{/*						<TextField*/}
				{/*							id='standard-number'*/}
				{/*							type='number'*/}
				{/*							inputProps={{*/}
				{/*								maxLength: 3,*/}
				{/*								inputMode: 'numeric',*/}
				{/*								pattern: '[0-9]*',*/}
				{/*								min: '0',*/}
				{/*							}}*/}
				{/*							variant='standard'*/}
				{/*							placeholder={`${curPages + 1}`}*/}
				{/*							value={curPages}*/}
				{/*							sx={{*/}
				{/*								height: '64px',*/}
				{/*								width: '64px',*/}
				{/*								'& input': {*/}
				{/*									height: '64px',*/}
				{/*									cursor: 'text',*/}
				{/*									p: '0',*/}
				{/*									textAlign: 'center',*/}
				{/*									fontSize: '24px',*/}
				{/*								},*/}
				{/*								'& input::-webkit-outer-spin-button,input::-webkit-inner-spin-button': {*/}
				{/*									appearance: 'none',*/}
				{/*									m: '0',*/}
				{/*									p: '0',*/}
				{/*								},*/}
				{/*							}}*/}
				{/*							onChange={(e: any) => {*/}
				{/*								let value: number = e.target.value;*/}
				{/*								const tilesLength = Math.ceil(content.tiles.length / 4);*/}

				{/*								if (isNaN(value)) {*/}
				{/*									setCurPages(0);*/}
				{/*									setInputPageValue('');*/}
				{/*								} else if (+value > tilesLength) {*/}
				{/*									value = tilesLength;*/}
				{/*									setInputPageValue(`${value}`);*/}
				{/*								} else if (+value <= 1) {*/}
				{/*									setCurPages(1);*/}
				{/*									setInputPageValue('1');*/}
				{/*									e.target.value = '';*/}
				{/*								}*/}

				{/*								if (+value > 0 && +value <= tilesLength) {*/}
				{/*									setCurPages(+value);*/}
				{/*								} else {*/}
				{/*									setCurPages(1);*/}
				{/*									setInputPageValue('');*/}
				{/*								}*/}
				{/*								setInputPageValue(`${value}`);*/}
				{/*							}}*/}
				{/*						/>*/}
				{/*					</Box>*/}
				{/*					<Button*/}
				{/*						sx={{*/}
				{/*							borderRadius: '0',*/}
				{/*							width: '48px',*/}
				{/*							height: '64px',*/}
				{/*							'& * path': {*/}
				{/*								fill: `${palette.primary.main}`,*/}
				{/*							},*/}
				{/*						}}*/}
				{/*						onClick={() => {*/}
				{/*							currPages && curPages + 1 <= Math.ceil(content.tiles.length / 4)*/}
				{/*								? setCurPages(curPages + 1)*/}
				{/*								: setCurPages(curPages);*/}
				{/*						}}*/}
				{/*					>*/}
				{/*						<ArrowRight />*/}
				{/*					</Button>*/}
				{/*				</Box>*/}
				{/*				<Box*/}
				{/*					display={'flex'}*/}
				{/*					alignItems={'center'}*/}
				{/*					p={'0px'}*/}
				{/*				>*/}
				{/*					<Typography*/}
				{/*						letterSpacing={'2px'}*/}
				{/*						sx={{*/}
				{/*							fontWeight: '500',*/}
				{/*							fontSize: '20px !important',*/}
				{/*							lineHeight: '24px',*/}
				{/*							textTransform: 'uppercase',*/}
				{/*							color: 'primary.main',*/}
				{/*						}}*/}
				{/*					>*/}
				{/*						{content.tiles ? (curPages >= 10 ? curPages : `0${curPages}`) : '01'}*/}
				{/*					</Typography>*/}
				{/*					<Typography*/}
				{/*						fontSize={'26px !important'}*/}
				{/*						letterSpacing={'2px'}*/}
				{/*						fontWeight={'200'}*/}
				{/*						sx={{*/}
				{/*							transform: 'translateY(1px)',*/}
				{/*						}}*/}
				{/*					>*/}
				{/*						/*/}
				{/*					</Typography>*/}
				{/*					<Typography*/}
				{/*						sx={{*/}
				{/*							fontWeight: '500',*/}
				{/*							fontSize: '14px !important',*/}
				{/*							lineHeight: '17px',*/}
				{/*							textTransform: 'uppercase',*/}
				{/*							color: 'primary.main',*/}
				{/*						}}*/}
				{/*					>*/}
				{/*						{content.tiles && content.tiles.length >= 10*/}
				{/*							? Math.ceil(content.tiles.length / 4)*/}
				{/*							: `0${Math.ceil(content.tiles.length / 4)}`}*/}
				{/*					</Typography>*/}
				{/*				</Box>*/}
				{/*			</Box>*/}
				{/*		</Box>*/}
				{/*	</Box>*/}
				{/*)}*/}
			</Grid>
		</Grid>
	);
};

export default PictureWithNameTitleAndDescriptionFrame;
