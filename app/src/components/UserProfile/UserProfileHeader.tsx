import { useContext } from 'react';
import AuthContext from '@/store/auth-context';
import { Box, Divider, Grid, Link, Typography, useTheme } from '@mui/material';
import MainButton from '@/ui/MainButton';
import { getRelativeLink } from '@/utils/string-tools';

const UserProfileHeader = () => {
	const { firstName, subscription } = useContext(AuthContext);
	const { palette } = useTheme();

	const hasSubscription = subscription && subscription.validSubscription;
	const subscriptionDate = subscription && subscription[0] && subscription[0].subscription_end_time.substring(0, 10);

	return (
		<Grid
			mt={6}
			item
			container
			flexDirection={'column'}
			xs={12}
			md={6}
			alignSelf={'start'}
		>
			<Typography variant={'h2'}>CZEŚĆ, {firstName && firstName.toUpperCase()}!</Typography>
			{hasSubscription && (
				<>
					<Typography
						mt={4}
						variant={'h4'}
						sx={{
							fontWeight: 600,
						}}
					>
						POSIADASZ WAŻNĄ PRENUMERATĘ DO
						<Box
							component={'span'}
							sx={{
								color: palette.secondary.main,
							}}
						>
							{` ${subscriptionDate}`}
						</Box>
					</Typography>
					<Typography
						variant={'h4'}
						sx={{
							fontWeight: 600,
						}}
					>
						ABY JĄ PRZEDŁUŻYĆ, KLIKNIJ W PRZYCISK PONIŻEJ
					</Typography>
				</>
			)}
			<Box mt={2}>
				<Link href={getRelativeLink('/o-czasopismie/zamow-prenumerate')}>
					<MainButton
						title={hasSubscription ? 'Przedłuż prenumeratę' : 'Kup prenumeratę'}
						color={palette.primary.main}
						borderColor={palette.primary.main}
					/>
				</Link>
			</Box>
			<Divider
				sx={{
					mt: 5,
					backgroundColor: palette.primary.main,
				}}
			/>
		</Grid>
	);
};

export default UserProfileHeader;
