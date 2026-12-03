import NextLink from 'next/link';
import { getEventLink, getRelativeLink } from '@/utils/string-tools';
import {
	Grid,
	Card,
	CardActions,
	CardContent,
	Typography,
	CardMedia,
	Link,
	Divider,
	useTheme,
	Box,
} from '@mui/material';
import { Arrow } from '@/ui/icons/Arrow';

type Props = {
	event: any;
};

const EventListSection = ({ event }: Props) => {
	const { typography, palette } = useTheme();

	return (
		<>
			{Array.isArray(event) ? (
				event.map((card: any, key: number) => (
					<Grid
						item
						xs={12}
						md={4}
						key={key}
					>
						<Card
							sx={{
								border: 'none',
								boxShadow: 'none',
								backgroundColor: 'inherit',
							}}
						>
							<CardMedia
								component='img'
								image={card.acf?.img?.url}
								alt={card.acf?.img?.alt}
								sx={{
									paddingBottom: 2,
									height: {
										xs: '230px',
										sm: '400px',
										md: '200px',
										lg: '250px',
										xl: '350px',
									},
								}}
							/>
							<Divider />
							<CardContent
								sx={{
									paddingLeft: 0,
									height: { xs: 'auto', md: '100px', lg: '80px' },
								}}
							>
								<Typography
									sx={{
										fontSize: typography.subtitle1.fontSize,
										fontWeight: typography.subtitle1.fontWeight,
										fontFamily: typography.subtitle1.fontFamily,
									}}
								>
									{card.acf?.title}
								</Typography>
								<Typography
									sx={{
										fontSize: typography.h6.fontSize,
										fontWeight: 400,
										textTransform: typography.h6.textTransform,
										color: palette.primary.main,
										fontFamily: typography.h6.fontFamily,
									}}
									color='text.secondary'
									gutterBottom
								>
									{card.acf?.detailed_info?.date} |{' '}
									{card.acf?.banner_place?.banner_town &&
									card.acf?.events_category !== 'Online' &&
									card.acf?.events_category !== 'Webinary'
										? `${card.acf?.banner_place?.banner_town}, ul.${card.acf?.banner_place?.banner_street} ${card.acf?.banner_place?.banner_street_number}`
										: card.acf?.events_category}{' '}
									{card.acf?.events_category !== 'Online' &&
										`${
											card.acf?.detailed_info?.price !== '0' && card.acf?.detailed_info?.price !== ''
												? '| ' + card.acf?.detailed_info?.price + 'ZŁ'
												: ''
										}`}
								</Typography>
							</CardContent>
							<CardActions sx={{ paddingLeft: 0 }}>
								<Link
									href={getEventLink(card.post_name, card.acf?.is_archival)}
									component={NextLink}
									color='inherit'
									underline='always'
									sx={{
										fontSize: typography.subtitle2.fontSize,
										fontWeight: typography.subtitle2.fontWeight,
										fontFamily: typography.subtitle2.fontFamily,
										marginLeft: 'auto',
										gap: '10px',
									}}
								>
									<Box
										component='span'
										pr={1}
									>
										Więcej informacji
									</Box>
									<Arrow color='black' />
								</Link>
							</CardActions>
							<Divider />
						</Card>
					</Grid>
				))
			) : (
				<Grid
					item
					xs={12}
					md={4}
				>
					<Card
						sx={{
							border: 'none',
							boxShadow: 'none',
							backgroundColor: 'inherit',
						}}
					>
						<CardMedia
							component='img'
							image={event.acf?.img?.url}
							alt={event.acf?.img?.alt}
							sx={{
								paddingBottom: 2,
								height: {
									xs: '230px',
									sm: '400px',
									md: '200px',
									lg: '250px',
									xl: '350px',
								},
							}}
						/>
						<Divider />
						<CardContent
							sx={{
								paddingLeft: 0,
								height: { xs: 'auto', md: '100px', lg: '80px' },
							}}
						>
							<Typography
								sx={{
									fontSize: typography.subtitle1.fontSize,
									fontWeight: typography.subtitle1.fontWeight,
									fontFamily: typography.subtitle1.fontFamily,
								}}
							>
								{event.acf?.title}
							</Typography>
							<Typography
								sx={{
									fontSize: typography.h6.fontSize,
									fontWeight: 400,
									textTransform: typography.h6.textTransform,
									color: palette.primary.main,
									fontFamily: typography.h6.fontFamily,
								}}
								color='text.secondary'
								gutterBottom
							>
								{event.acf?.detailed_info?.date ? event.acf?.detailed_info?.date + '|' : ''}{' '}
								{event.acf?.banner_place?.banner_town &&
								event.acf?.events_category !== 'Online' &&
								event.acf?.events_category !== 'Webinary'
									? `${event.acf?.banner_place?.banner_town}, ul.${event.acf?.banner_place?.banner_street} ${event.acf?.banner_place?.banner_street_number}, ${event.acf?.banner_place?.banner_zip_code}`
									: event.acf?.banner_remote}{' '}
								{event.acf?.detailed_info &&
								event.acf?.events_category !== 'Online' &&
								event.acf?.detailed_info?.price !== '0' &&
								event.acf?.detailed_info?.price !== ''
									? '| ' + event.acf?.detailed_info?.price + 'ZŁ'
									: ''}
							</Typography>
						</CardContent>
						<CardActions sx={{ paddingLeft: 0 }}>
							<Link
								href={getEventLink(event.post_name, event.acf?.is_archival)}
								component={NextLink}
								color='inherit'
								underline='always'
								sx={{
									fontSize: typography.subtitle2.fontSize,
									fontWeight: typography.subtitle2.fontWeight,
									fontFamily: typography.subtitle2.fontFamily,
									marginLeft: 'auto',
									gap: '10px',
								}}
							>
								<Box
									component='span'
									pr={1}
								>
									Więcej informacji
								</Box>
								<Arrow color='black' />
							</Link>
						</CardActions>
						<Divider />
					</Card>
				</Grid>
			)}
		</>
	);
};

export default EventListSection;
