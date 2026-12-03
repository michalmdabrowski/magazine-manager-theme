import ButtonLine from '@/ui/icons/ButtonLine';
import { getRelativeLink } from '@/utils/string-tools';
import { Box, Grid, Link, SvgIcon, Typography, useTheme } from '@mui/material';
import BlockedContentImage from '@/ui/images/blocked-content-image.png';
import { loginPage, registrationPage } from '@/store/fixed-routing';
import Settings from '@/model/Settings';
import SettingsData from '@/data/settings.json';

type Props = {
	content: any;
};

const ArticleBlockedLogin = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();
	const settingsData = Settings.fromApiResponse(SettingsData);

	return (
		<Grid
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				flexDirection={'column'}
				display={'flex'}
				m={'40px 0 40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				<Box
					border={`1px solid ${palette.secondary.main}`}
					p={'24px'}
				>
					<Box
						bgcolor={palette.secondary.light}
						p={'64px 130px'}
						position={'relative'}
						display={'flex'}
						flexDirection={'column'}
						gap={'40px'}
						sx={{
							[breakpoints.down('xl')]: { p: '64px 45px' },
							[breakpoints.down('md')]: { p: '64px 20px' },
						}}
					>
						<Box
							display={'flex'}
							flexDirection={'column'}
							gap={'16px'}
						>
							<Typography
								variant='h5'
								lineHeight={'22px'}
								color={palette.secondary.main}
								textTransform={'uppercase'}
								sx={{
									[breakpoints.down('md')]: {
										textAlign: 'center',
									},
								}}
							>
								{content.login_header
									? content.login_header
									: settingsData.blockedArticle.title
										? settingsData.blockedArticle.title
										: ''}
							</Typography>
							<Typography
								variant='body1'
								color={palette.secondary.main}
								sx={{
									'&:first-letter': {
										textTransform: 'capitalize',
									},
									[breakpoints.down('md')]: {
										textAlign: 'center',
									},
								}}
							>
								{content.login_subheader
									? content.login_subheader
									: settingsData.blockedArticle.subtitle
										? settingsData.blockedArticle.subtitle
										: ''}{' '}
								<Link
									href={getRelativeLink(loginPage)}
									target={''}
									fontWeight={typography.body1.fontWeight}
									fontSize={typography.body1.fontSize}
									lineHeight={'22px'}
									color={palette.secondary.main}
									sx={{
										[breakpoints.down('md')]: {
											fontSize: '14px',
										},
									}}
								>
									Zaloguj się
								</Link>
							</Typography>
						</Box>
						<Box
							display={'flex'}
							gap={'24px'}
							justifyContent={'space-between'}
						>
							<Box
								display={'flex'}
								flexDirection={'column'}
								alignItems={'flex-start'}
								gap={'24px'}
								flex={'0 1 55%'}
								sx={{
									[breakpoints.down('md')]: {
										alignItems: 'center',
										flexBasis: '100%',
									},
								}}
							>
								<Typography
									fontSize={'36px'}
									fontWeight={'700'}
									lineHeight={'44px'}
									textTransform={'uppercase'}
									sx={{
										zIndex: '1',
										[breakpoints.down('lg')]: {
											fontSize: '28px',
										},
										[breakpoints.down('md')]: {
											textAlign: 'center',
										},
										[breakpoints.down('sm')]: {
											width: '100%',
											fontSize: '20px',
											lineHeight: '26px',
										},
									}}
								>
									{content.login_large_text
										? content.login_large_text
										: settingsData.blockedArticle.text
											? settingsData.blockedArticle.text
											: ''}
								</Typography>
								<Link
									href={getRelativeLink(registrationPage)}
									target={''}
									sx={{
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
										gap: '8px',
										padding: '16px 24px',
										borderRadius: '40px',
										backgroundColor: 'primary.main',
										color: `${palette.primary.light}`,
										fontWeight: '500',
										fontSize: '16px',
										lineHeight: '20px',
										textDecoration: 'none',
										'& *': {
											stroke: `${palette.primary.light}`,
										},
										'&:hover': {
											backgroundColor: `${palette.secondary.main}`,
										},
									}}
								>
									<ButtonLine />
									Zarejestruj się
								</Link>
							</Box>
							{content.login_image || settingsData.blockedArticle.image ? (
								<Box
									display={'flex'}
									sx={{
										flexBasis: '45%',
										position: 'relative',
										[breakpoints.down('md')]: {
											display: 'none',
										},
									}}
								>
									<Box
										component={'img'}
										src={content.login_image.url ? content.login_image.url : settingsData.blockedArticle.image.url}
										alt={content.login_image.alt ? content.login_image.alt : settingsData.blockedArticle.image.alt}
										sx={{
											position: 'absolute',
											right: '-40px',
											bottom: '-63px',
											objectFit: 'contain',
											aspectRatio: '320/360',
											width: '240px',
											[breakpoints.up('xl')]: {
												width: '265px',
											},
											[breakpoints.down('xl')]: {
												width: '230px',
												right: '-20px',
											},
											[breakpoints.down('lg')]: {
												right: '50px',
											},
										}}
									/>
								</Box>
							) : (
								<Box
									sx={{
										flexBasis: '45%',
										position: 'relative',
										[breakpoints.down('md')]: {
											display: 'none',
										},
									}}
								>
									<Box
										component={'img'}
										src={BlockedContentImage.src}
										alt={'Grafika'}
										sx={{
											position: 'absolute',
											right: '-40px',
											bottom: '-63px',
											objectFit: 'contain',
											aspectRatio: '320/360',
											width: '240px',
											[breakpoints.up('xl')]: {
												width: '265px',
											},
											[breakpoints.down('xl')]: {
												width: '230px',
												right: '-20px',
											},
											[breakpoints.down('lg')]: {
												right: '50px',
											},
										}}
									/>
								</Box>
							)}
						</Box>
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
};

export default ArticleBlockedLogin;
