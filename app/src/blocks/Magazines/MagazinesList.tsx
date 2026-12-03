import { Box, useTheme, Grid, useMediaQuery } from '@mui/material';
import useMultiStep from '@/hooks/useMultiStep';
import PaginationSlide from '@/ui/PaginationSlide';
import Magazine from './Magazine';

type Props = {
	content: any;
};

const MagazinesList = ({ content }: Props) => {
	const { palette } = useTheme();
	const xsm = useMediaQuery('(max-width:548px)', { noSsr: true });
	const xmd = useMediaQuery('(min-width:871px)', { noSsr: true });
	const xlg = useMediaQuery('(min-width:1149px)', { noSsr: true });

	const array = content.magazines;
	function chunkReduce<T>(arr: T[]): T[][] {
		let numberOfMagazines = 8;
		if (xmd) numberOfMagazines = 20;
		if (xlg) numberOfMagazines = 20;
		return arr.reduce((chunk, curr, i) => {
			if (i % numberOfMagazines === 0) chunk.push([]);
			chunk[chunk.length - 1].push(arr[i]);
			return chunk;
		}, [] as T[][]);
	}
	const rows = chunkReduce(array);

	const { steps, currentStepIndex, step, back, next, changePage } = useMultiStep(
		content.magazines &&
			rows.map((magazine: any) => (
				<Magazine
					key={magazine.id}
					magazine={magazine}
				/>
			)),
	);

	return (
		<Box
			sx={{
				margin: {
					xs: '34px 24px 40px',
					sm: '64px 28px 40px',
					lg: '64px 8.5% 40px',
				},
			}}
		>
			<Grid
				container
				pb={5}
				// justifyContent={xsm ? 'center' : 'space-between'}
				sx={{
					display: 'grid',
					// wrap: { xs: 'wrap', md: 'nowrap' },
					justifyContent: { xs: 'center', md: 'space-between' },
					rowGap: {
						xs: '34px',
						sm: '64px',
					},
					columnGap: '16px',
					gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 280px))',
				}}
			>
				{step}
			</Grid>
			{steps.length > 1 && (
				<Box
					position='relative'
					display='flex'
					alignItems='end'
					justifyContent='end'
					sx={{ paddingRight: { xs: '9px', sm: '0' } }}
				>
					<PaginationSlide
						steps={steps}
						currentStepIndex={currentStepIndex}
						back={back}
						next={next}
						changePage={changePage}
						color={palette.primary.main}
					/>
				</Box>
			)}
		</Box>
	);
};

export default MagazinesList;
