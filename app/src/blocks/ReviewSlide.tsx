import React, { useEffect, useState } from 'react';
import { Typography, Grid, Box, Divider, Button, TextField } from '@mui/material';
import Apostrophe from '@/ui/icons/Apostrophe';
import theme from '@/styles/theme';
import Review from '../components/Review';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import { ArrowRight } from '@/ui/icons/ArrowRight';

type Props = {
	content: any;
};

const ReviewSlide = ({ content }: Props) => {
	const [currentPage, setCurrentPage] = useState(0);
	const [inputValue, setInputValue] = useState('');
	const typeText = content?.type ? content?.type : 'h1';

	if (currentPage >= content.customer_block.length) {
		setCurrentPage(content.customer_block.length - 1);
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
				p={'64px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'48px'}
				sx={{
					[theme.breakpoints.down('lg')]: {
						padding: '64px 26px 40px',
					},
				}}
			>
				{content.title ? (
					<Typography
						component={typeText}
						variant={'h1'}
						lineHeight={'43.88px'}
						sx={{
							textTransform: 'uppercase',
						}}
					>
						{content.title}
					</Typography>
				) : (
					''
				)}
				<Box
					display={'flex'}
					gap={'32px'}
				>
					<Divider
						orientation='vertical'
						flexItem
						sx={{
							borderBottomWidth: 5,
							'&::before, &::after': {
								borderColor: 'secondary.main',
							},
							[theme.breakpoints.down('sm')]: {
								display: 'none',
							},
						}}
					>
						<Apostrophe />
					</Divider>
					<Box
						width={'100%'}
						display={'flex'}
						flexDirection={'column'}
						alignItems={'flex-start'}
						gap={'64px'}
						p={'40px 0px 0px'}
						sx={{
							[theme.breakpoints.down('sm')]: {
								alignItems: 'center',
							},
						}}
					>
						<Review customerBlock={content.customer_block[currentPage]} />
						<Box
							display={'flex'}
							justifyContent={'flex-end'}
							width={'100%'}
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
										[theme.breakpoints.down('sm')]: {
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
											[theme.breakpoints.down('sm')]: {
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
													fill: `${theme.palette.primary.main}`,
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
													} else if (value > content.customer_block.length) {
														value = content.customer_block.length;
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
													fill: `${theme.palette.primary.main}`,
												},
											}}
											onClick={() => {
												currentPage + 1 !== content.customer_block.length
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
												fontSize: '20px',
												lineHeight: '24px',
												textTransform: 'uppercase',
												color: 'primary.main',
											}}
										>
											{content.customer_block
												? currentPage + 1 >= 10
													? currentPage + 1
													: `0${currentPage + 1}`
												: '01'}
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
												fontSize: '14px',
												lineHeight: '17px',
												textTransform: 'uppercase',
												color: 'primary.main',
											}}
										>
											{content.customer_block
												? content.customer_block.length >= 10
													? content.customer_block.length
													: `0${content.customer_block.length}`
												: '01'}
										</Typography>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
};

export default ReviewSlide;
