import { useState } from 'react';
import { Box, Button, Divider, Grid, TextField, Typography, useTheme } from '@mui/material';
import ArticleTile from '@/components/ArticleTile';
import { ArrowRight } from '@/ui/icons/ArrowRight';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';

type Props = {
	content: any;
};

const ArticlesListPagination = ({ content }: Props) => {
	const { breakpoints, palette } = useTheme();
	const [currentPage, setCurrentPage] = useState(0);
	const [inputValue, setInputValue] = useState('');
	let page: any[] = [];
	let pages: any[] = [];
	let count = 0;
	let perRow = content?.row_number ? content?.row_number : 1;
	const buttonText = content?.button_text ? content?.button_text : 'Przeczytaj';
	const typeText = content?.type ? content?.type : 'h1';

	{
		content.post
			? content.post.forEach((tile: any, index: number) => {
					count++;
					page.push(tile);
					if (count % (3 * perRow) === 0 || index === content.post.length - 1) {
						count = 0;
						pages.push(page);
						page = [];
					}
				})
			: '';
	}

	if (currentPage >= pages.length) {
		setCurrentPage(pages.length - 1);
	}

	return (
		<Grid
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				flexDirection={'column'}
				display={'flex'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0 26px',
					},
					[breakpoints.down('md')]: {
						p: '0px 104px 0px',
					},
					[breakpoints.down('sm')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				{content.title ? (
					<Typography
						component={typeText}
						variant='h1'
						color={palette.primary.main}
						mb={'32px'}
						mt={'20px'}
					>
						{content.title}
					</Typography>
				) : (
					''
				)}
				<Grid
					display={'flex'}
					flexWrap={'wrap'}
					justifyContent={'flex-start'}
					gap={'5%'}
					rowGap={'32px'}
					sx={{
						'& > div': {
							flexBasis: '30%',
						},
						[breakpoints.down('md')]: {
							flexDirection: 'column',
							flexWrap: 'nowrap',
							gap: '32px',
						},
					}}
				>
					{content.post
						? pages[currentPage].map((article: any) => (
								<ArticleTile
									key={'article-' + article.ID}
									article={article}
									buttonText={buttonText}
								/>
							))
						: ''}
				</Grid>
				<Box
					display={'flex'}
					justifyContent={'flex-end'}
					width={'100%'}
					mt={'40px'}
				>
					<Box
						display={pages.length === 1 ? 'none' : 'flex'}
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
										currentPage !== 0 ? setCurrentPage(currentPage - 1) : setCurrentPage(currentPage);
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
										onInput={(e: any) => {
											let value: number = e.target.value;
											if (isNaN(value)) {
												setCurrentPage(0);
												setInputValue('');
											} else if (value > pages.length) {
												value = pages.length;
												setInputValue(`${value}`);
											} else if (value <= 1) {
												setCurrentPage(0);
												setInputValue('1');
												e.target.value = '';
											}

											if (value > 0) {
												setCurrentPage(value - 1);
											} else {
												setCurrentPage(0);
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
										currentPage + 1 !== pages.length ? setCurrentPage(currentPage + 1) : setCurrentPage(currentPage);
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
									{content.post ? (currentPage + 1 >= 10 ? currentPage + 1 : `0${currentPage + 1}`) : '01'}
								</Typography>
								<Typography
									fontSize={'26px'}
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
										? pages.length >= 10
											? pages.length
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

export default ArticlesListPagination;
