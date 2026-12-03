import { loginPage } from '@/store/fixed-routing';
import ButtonLine from '@/ui/icons/ButtonLine';
import { getRelativeLink } from '@/utils/string-tools';
import { Grid, Typography, useTheme, Box, Link } from '@mui/material';
import slugify from 'slugify';

type Props = {
	content: any;
};

const VideoSubscriberBlocked = ({ content }: Props) => {
	const { breakpoints, palette, typography } = useTheme();

	return (
		<Grid
			id={slugify(content.title)}
			container
			justifyContent={'center'}
			bgcolor={palette.secondary.light}
		>
			<Grid
				item
				xs={12}
				lg={10}
				p={'64px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '64px 26px 40px',
					},
				}}
			>
				{content.title_above_section ? (
					<Typography
						fontSize={'36px'}
						fontWeight={'500'}
						color={palette.secondary.main}
						sx={{ textTransform: 'uppercase' }}
					>
						{content.title_above_section}
					</Typography>
				) : (
					''
				)}
				<Box
					display={'flex'}
					justifyContent={'center'}
					alignItems={'center'}
					bgcolor={'#0A0A0A'}
					sx={{
						aspectRatio: '16/9',
					}}
				>
					<Box
						border={`1px solid ${palette.secondary.main}`}
						p={'24px'}
						bgcolor={palette.primary.light}
						width={'75%'}
						my={'50px'}
						sx={{
							[breakpoints.down('lg')]: {
								width: '85%',
							},
						}}
					>
						<Box
							bgcolor={palette.secondary.light}
							p={'48px'}
							position={'relative'}
							sx={{
								[breakpoints.down('md')]: {
									p: '48px 8px',
								},
							}}
						>
							<Box
								display={'flex'}
								flexDirection={'column'}
								gap={'16px'}
							>
								<Typography
									fontSize={'18px'}
									fontWeight={'600'}
									lineHeight={'22px'}
									color={palette.secondary.main}
									sx={{
										[breakpoints.down('md')]: {
											textAlign: 'center',
										},
									}}
								>
									To wideo jest dostępne dla prenumeratorów.
								</Typography>
								<Typography
									variant='body1'
									color={palette.secondary.main}
									sx={{
										[breakpoints.down('md')]: {
											textAlign: 'center',
										},
									}}
								>
									Jesteś już subskrybentem?{' '}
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
								flexDirection={'column'}
								gap={'24px'}
								mt={'53px'}
								width={'60%'}
								sx={{
									[breakpoints.down('md')]: {
										width: '100%',
									},
								}}
							>
								<Typography
									fontSize={'30px'}
									fontWeight={'700'}
									lineHeight={'36px'}
									color={'#000000'}
									sx={{
										[breakpoints.down('md')]: {
											textAlign: 'center',
											lineHeight: '22px',
										},
									}}
								>
									Wykup prenumeratę, aby obejrzeć nagranie
								</Typography>
								<Box
									display={'flex'}
									sx={{
										[breakpoints.down('md')]: {
											width: '100%',
											justifyContent: 'center',
										},
									}}
								>
									<Link
										href={''}
										target={''}
										sx={{
											display: 'flex',
											justifyContent: 'center',
											alignItems: 'center',
											gap: '8px',
											padding: '16px 24px',
											borderRadius: '40px',
											backgroundColor: 'primary.main',
											color: 'primary.light',
											fontWeight: '500',
											fontSize: '14px',
											lineHeight: '20px',
											textTransform: 'none',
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
										Subskrybuj
									</Link>
								</Box>
								{content.image ? (
									<Box
										component={'img'}
										src={content?.image?.url}
										alt={content?.image?.alt}
										height={'75%'}
										position={'absolute'}
										right={'50px'}
										bottom={'0px'}
										sx={{
											[breakpoints.down('lg')]: {
												right: '20px',
											},
											[breakpoints.down('md')]: {
												display: 'none',
											},
										}}
									/>
								) : (
									''
								)}
							</Box>
						</Box>
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
};

export default VideoSubscriberBlocked;
