import React from 'react';
import { getEventLink } from '@/utils/string-tools';
import { Box, Divider, Typography, useTheme } from '@mui/material';
import MainButton from '../../ui/MainButton';

type Props = {
	event: any;
	title: string;
	typeText: any;
};

const Events = ({ event, title, typeText }: Props) => {
	const appUrl = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';

	const whiteButton = appUrl === 'Smart Business';

	const { typography, palette } = useTheme();
	return (
		<Box
			display='flex'
			justifyContent='center'
			alignItems={{ xs: 'center', lg: 'flex-start' }}
			sx={{
				flexDirection: { xs: 'column', lg: 'row' },
				rowGap: { xs: '60px', md: '30px', lg: '0' },
			}}
		>
			<Box
				mr={{ xs: 0, lg: 2 }}
				pt={4}
				sx={{ width: { xs: '90%', lg: '37%' } }}
			>
				<Typography
					component={typeText}
					sx={{
						textAlign: { xs: 'center', sm: 'right' },
						fontWeight: typography.h2.fontWeight,
						textTransform: typography.h2.textTransform,
						fontFamily: typography.h2.fontFamily,
						color: palette.primary.light,
						paddingBottom: { xs: '32px', sm: '48px' },
						fontSize: { xs: '30px', md: typography.h2.fontSize },
					}}
				>
					{title}
				</Typography>
				{event.acf.event_img_main_page.url && (
					<Box
						component='img'
						alt={event.acf.event_img_main_page.alt ? event.acf.event_img_main_page.alt : ''}
						src={event.acf.event_img_main_page.url}
						sx={{
							display: { xs: 'block', sm: 'none' },
							cursor: 'pointer',
							height: { xs: '100%', lg: '650px' },
							width: { xs: '100%', md: '100%', lg: '100%', xl: '650px' },
							objectFit: 'cover',
						}}
						mb={4}
						onClick={() => {
							const url = getEventLink(event.post_name, event.acf?.is_archival);
							window.open(url);
						}}
					/>
				)}
				<Typography
					sx={{
						paddingBottom: '24px',
						fontSize: typography.h4.fontSize,
						fontWeight: typography.h4.fontWeight,
						textTransform: typography.h4.textTransform,
						textAlign: { xs: 'center', sm: typography.subtitle2.textAlign },
						fontFamily: typography.h4.fontFamily,
						color: palette.primary.light,
					}}
				>
					{event.acf.title}
				</Typography>
				<Typography
					sx={{
						paddingBottom: '24px',
						fontSize: typography.subtitle2.fontSize,
						fontWeight: typography.subtitle2.fontWeight,
						textAlign: { xs: 'center', sm: typography.subtitle2.textAlign },
						fontFamily: typography.subtitle2.fontFamily,
						color: palette.primary.light,
						maxWidth: { xs: 'unset', lg: '75%' },
						marginLeft: 'auto',
					}}
				>
					{event.post_excerpt}
				</Typography>
				<Box
					textAlign={{ xs: 'center', sm: 'right' }}
					mb={{ xs: 4, sm: 0 }}
				>
					<MainButton
						title={'Weź udział'}
						color={whiteButton ? palette.primary.main : palette.primary.light}
						backgroundColor={whiteButton ? palette.background.default : ''}
						bgColorHover={whiteButton ? palette.background.default : ''}
						borderColor={whiteButton ? palette.background.default : palette.primary.light}
						onClick={() => {
							const url = getEventLink(event.post_name, event.acf?.is_archival);
							window.open(url);
						}}
					/>
				</Box>
			</Box>
			<Divider
				orientation='vertical'
				flexItem
				sx={{
					backgroundColor: palette.primary.light,
					marginBottom: { xs: '-100px', md: '-118px', lg: '-95px' },
				}}
			/>
			<Box
				display='flex'
				alignItems='center'
				sx={{
					display: { xs: 'none', sm: 'block' },
					pl: { md: '20px' },
					width: { xs: '90%', lg: '45%' },
					height: '100%',
					margin: { xs: '0 auto', lg: '0' },
					minHeight: { xs: '280px', sm: '500px', md: '550px' },
				}}
			>
				{event.acf.event_img_main_page.url && (
					<Box
						component='img'
						alt={event.acf.event_img_main_page.alt ? event.acf.event_img_main_page.alt : ''}
						src={event.acf.event_img_main_page.url}
						sx={{
							paddingTop: { xs: '48px', md: '96px', lg: '45px' },
							cursor: 'pointer',
							height: { xs: '100%', lg: '650px' },
							width: { xs: '100%', md: '100%', lg: '100%', xl: '650px' },
							objectFit: 'cover',
						}}
						onClick={() => {
							const url = getEventLink(event.post_name, event.acf?.is_archival);
							window.open(url);
						}}
					/>
				)}
			</Box>
		</Box>
	);
};

export default Events;
