import { Box, Divider, Link, useTheme } from '@mui/material';
import useMultiStep from '@/hooks/useMultiStep';
import Event from './Event';
import { InIcon } from '@/ui/icons/InIcon';
import { FbIcon } from '@/ui/icons/FbIcon';
import PaginationSlide from '@/ui/PaginationSlide';

type Props = {
	content: any;
};

const Events = ({ content }: Props) => {
	const { palette } = useTheme();
	const title = content && content.title;
	const typeText = content?.type ? content?.type : 'body1';
	const { steps, currentStepIndex, step, back, next, changePage } = useMultiStep(
		content.wydarzenie &&
			content.wydarzenie.map((event: any) => (
				<Event
					key={event.id}
					event={event}
					title={title}
					typeText={typeText}
				/>
			)),
	);

	return (
		<Box
			pt={3}
			pb={3}
			mb={6}
			mt={6}
			sx={{ background: palette.customColors.dark }}
		>
			<Divider sx={{ backgroundColor: palette.background.default }} />
			{step}
			<Box
				position='relative'
				display='flex'
				alignItems={{ xs: 'center', sm: 'end' }}
				justifyContent='space-between'
				flexDirection={{ xs: 'column', sm: 'row' }}
				zIndex={10}
				sx={{
					bottom: { xs: '0', md: '0', lg: '10px' },
					pt: { xs: '50px', md: '50px', lg: '25px' },
					pb: '20px',
					px: { xs: '7px', md: '0' },
					paddingLeft: { xs: '7px', md: '40px', lg: '135px' },
					width: { xs: '93%', lg: '45%' },
					margin: { xs: '0 auto', lg: '0' },
				}}
			>
				<Box
					display='flex'
					alignSelf={{ xs: 'center', sm: 'flex-end' }}
					sx={{ gap: { xs: '10px', md: '15px', lg: '20px' }, order: { xs: 1, sm: 'unset' } }}
				>
					{content.wydarzenie[currentStepIndex]?.acf?.event_facebook_url && (
						<Link
							href={content.wydarzenie[currentStepIndex]?.acf?.event_facebook_url}
							target='_blank'
							color='inherit'
							aria-label={'Facebook link'}
						>
							<FbIcon />
						</Link>
					)}
					{content.wydarzenie[currentStepIndex]?.acf?.event_linkedin_url && (
						<Link
							href={content.wydarzenie[currentStepIndex]?.acf?.event_linkedin_url}
							target='_blank'
							color='inherit'
							aria-label={'Linkedin link'}
						>
							<InIcon />
						</Link>
					)}
				</Box>
				<PaginationSlide
					steps={steps}
					currentStepIndex={currentStepIndex}
					back={back}
					next={next}
					changePage={changePage}
					isBanner={true}
				/>
			</Box>
			<Divider sx={{ backgroundColor: palette.background.default }} />
		</Box>
	);
};

export default Events;
