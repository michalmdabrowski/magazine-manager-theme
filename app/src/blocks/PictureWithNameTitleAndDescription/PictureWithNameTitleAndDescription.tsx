import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { Box, Button, Divider, Grid, TextField, Typography, useTheme } from '@mui/material';
import { useId, useState } from 'react';
import PictureWithNameTitleAndDescriptionTile from './PictureWithNameTitleAndDescriptionTile';
import { cleanUpHtml } from '@/utils/string-tools';
import slugify from 'slugify';

type Props = {
	content: any;
};

const PictureWithNameTitleAndDescription = ({ content }: Props) => {
	const { breakpoints, palette } = useTheme();
	const [currentPage, setCurrentPage] = useState(0);
	const [active, setActive] = useState(false);
	const [currentTile, setCurrentTile] = useState(-1);
	const [inputValue, setInputValue] = useState('');
	const id = slugify(content.title_above_section ? content.title_above_section : useId());
	const typeText = content?.type ? content?.type : 'h1';
	let page: any[] = [];
	let pages: any[] = [];
	let count = 0;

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
						component={typeText}
						variant={'h1'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title_above_section}
					</Typography>
				)}
				<Grid
					display={active ? 'block' : 'grid'}
					gridTemplateColumns={'repeat(3, 1fr)'}
					width={'100%'}
					gap={'32px'}
					sx={{
						'&:after': {
							display: `${
								currentPage === pages.length - 1 ? (pages[pages.length - 1].length < 3 ? 'block' : 'none') : 'none'
							}`,
							content: "''",
							width: '272px',
							height: '1px',
						},
						[breakpoints.down('sm')]: {
							gridTemplateColumns: '1fr',
						},
					}}
				>
					{content.tiles
						? pages[active ? 0 : currentPage].map((tile: any, index: number) => {
								const clean: any = cleanUpHtml(tile.description ? tile.description : '');
								return (
									<PictureWithNameTitleAndDescriptionTile
										key={index}
										tile={tile}
										index={index}
										active={active}
										currentTile={currentTile}
										description={clean}
										handleClick={() => {
											setActive(!active);
											setCurrentTile(currentPage * 3 + index);
											scrollToTopOfSection();
										}}
									/>
								);
							})
						: ''}
				</Grid>
				<Box
					display={active ? 'flex' : 'none'}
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
			</Grid>
		</Grid>
	);
};

export default PictureWithNameTitleAndDescription;
