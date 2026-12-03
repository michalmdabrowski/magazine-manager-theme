import { ReactElement, useState } from 'react';
import { Box, Divider, Button, Typography, useTheme, TextField } from '@mui/material';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import { ArrowRight } from '@/ui/icons/ArrowRight';

type Props = {
	steps: ReactElement[];
	currentStepIndex: number;
	back: () => void;
	next: () => void;
	changePage: (index: number) => void;
	color?: string;
	isBanner?: boolean;
	resetAutoplay?: () => void;
	visible?: boolean;
	noMarginBottom?: boolean;
};

const PaginationSlide = ({
	steps,
	currentStepIndex,
	back,
	next,
	changePage,
	color,
	isBanner,
	resetAutoplay,
	visible,
	noMarginBottom = false,
}: Props) => {
	const { typography, palette } = useTheme();
	const [inputValue, setInputValue] = useState('');

	return (
		<Box
			display={'flex'}
			flexDirection={'column'}
			sx={{
				visibility: visible ? 'hidden' : 'visible',
			}}
		>
			<Divider
				sx={{
					alignSelf: 'flex-end',
					backgroundColor: color === palette.primary.main ? palette.primary.main : palette.primary.light,
					width: '100%',
					// TODO: WHY ??
					// color === palette.primary.main
					//   ? { xs: "200px", sm: "270px", md: "272px", lg: "400px" }
					//   : { xs: "180px", sm: "250px", md: "272px" },
				}}
			/>
			<Box
				display='flex'
				justifyContent='space-between'
				alignItems={'center'}
				pt={2}
				mb={noMarginBottom ? 0 : 4}
			>
				<Box display={'flex'}>
					<Button
						aria-label={'Strzałka w lewo'}
						onClick={() => {
							back();
							setInputValue('');
						}}
					>
						{color === palette.primary.main ? <ArrowLeft color='#1D1D1B' /> : <ArrowLeft color='#FAFAFA' />}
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
							placeholder={`${currentStepIndex + 1}`}
							value={inputValue}
							color={isBanner ? 'secondary' : 'primary'}
							sx={{
								height: '64px',
								width: '64px',
								'& input': {
									height: '64px',
									cursor: 'text',
									p: '0',
									textAlign: 'center',
									fontSize: '24px',
									color: `${isBanner ? `${palette.primary.light}` : `${palette.primary.main}`}`,
								},
								'& input::-webkit-outer-spin-button, input::-webkit-inner-spin-button': {
									appearance: 'none',
									m: '0',
									p: '0',
								},
							}}
							onInput={(e: any) => {
								let value: any = e.target.value;
								if (isNaN(value)) {
									changePage(0);
									setInputValue('');
								} else if (value > steps.length) {
									return;
								} else if (value <= 1) {
									changePage(1);
									setInputValue('1');
									e.target.value = '1';
								}

								if (value > 0) {
									changePage(value - 1);
								} else {
									changePage(0);
									setInputValue('');
								}
								setInputValue(`${value}`);
								if (resetAutoplay) {
									resetAutoplay();
								}
							}}
						/>
					</Box>
					<Button
						aria-label={'Strzałka w prawo'}
						onClick={() => {
							next();
							setInputValue('');
						}}
					>
						{color === palette.primary.main ? <ArrowRight color='#1D1D1B' /> : <ArrowRight color='#FAFAFA' />}
					</Button>
				</Box>
				<Typography
					sx={{
						fontSize: typography.h4.fontSize,
						fontWeight: typography.h4.fontWeight,
						fontFamily: typography.h4.fontFamily,
						color: color === palette.primary.main ? palette.primary.main : palette.primary.light,
					}}
				>
					0{currentStepIndex + 1}/
					<Box
						component='span'
						sx={{
							fontSize: typography.h6.fontSize,
							fontWeight: typography.h6.fontWeight,
						}}
					>
						0{steps.length}
					</Box>
				</Typography>
			</Box>
		</Box>
	);
};

export default PaginationSlide;
