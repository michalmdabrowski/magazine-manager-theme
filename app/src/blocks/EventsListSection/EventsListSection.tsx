import useMultiStep from '@/hooks/useMultiStep';
import PaginationSlide from '@/ui/PaginationSlide';
import { Box, Typography, useTheme, Grid } from '@mui/material';
import EventListSection from './EventListSection';

type Props = {
	content: any;
};

const EventsListSection = ({ content }: Props) => {
	const { typography, palette } = useTheme();
	const title = content && content.title;
	const typeText = content?.type ? content?.type : 'h2';
	const version = content && content.version === 'normal';
	const array = content.event;

	function chunkReduce<T>(arr: T[]): T[][] {
		return arr.reduce((chunk, curr, i) => {
			if (i % 3 === 0) chunk.push([]);
			chunk[chunk.length - 1].push(arr[i]);
			return chunk;
		}, [] as T[][]);
	}

	const rows = chunkReduce(array);

	const { steps, currentStepIndex, step, back, next, changePage } = useMultiStep(
		content.event &&
			rows.map((event: any) => (
				<EventListSection
					key={event.id}
					event={event}
				/>
			)),
	);
	return (
		<Box
			py={5}
			sx={{
				px: { xs: '25px', sm: '35px', md: '30px', lg: '128px' },
				bgcolor: version ? 'transparent' : palette.orange.light,
			}}
		>
			<Box>
				<Typography
					component={typeText}
					pb={4}
					sx={{
						textAlign: typography.h2.textAlign,
						fontSize: { xs: '28px', md: typography.h2.fontSize },
						fontWeight: typography.h2.fontWeight,
						textTransform: typography.h2.textTransform,
						fontFamily: typography.h2.fontFamily,
						color: version ? palette.primary.main : palette.orange.main,
					}}
				>
					{title}
				</Typography>
				<Grid
					container
					columnSpacing={3}
					rowSpacing={6}
					pb={5}
					sx={{ wrap: { xs: 'wrap', md: 'nowrap' } }}
				>
					{step}
				</Grid>
				<Box
					position='relative'
					display='flex'
					alignItems='end'
					justifyContent='end'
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
			</Box>
		</Box>
	);
};

export default EventsListSection;
