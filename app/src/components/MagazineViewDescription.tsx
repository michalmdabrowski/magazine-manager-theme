import { Box, Divider, Grid, Typography, useTheme } from '@mui/material';
import MainButton from '@/ui/MainButton';
import Link from 'next/link';
import AuthContext from '@/store/auth-context';
import { useContext } from 'react';
import { cleanUpHtml } from '@/utils/string-tools';
import { APP_SETTINGS } from '@/styles/theme';

type Props = {
	content: any;
	desc: string;
};

const MagazineViewDescription = ({ content, desc }: Props) => {
	const { palette, typography } = useTheme();
	const freeMagazine = APP_SETTINGS.magazineFree;
	const { subscription } = useContext(AuthContext);
	const fullVersion = subscription?.validSubscription || content.magazineAccess === 'all';

	const joomag = fullVersion ? content.magazineVersion?.full_version : content.magazineVersion?.demo_version;

	return (
		<Box
			display='flex'
			sx={{
				flexDirection: { xs: 'column', md: 'row' },
				height: '100%',
				padding: {
					xs: '0 25px 20px',
					sm: '0 30px 20px',
					md: '0 30px 20px',
					lg: '0 8.1% 20px',
					xl: '0 8.3% 20px',
				},
				gap: {
					xs: '0px',
					md: '40px',
				},
			}}
		>
			<Grid
				item
				container
				xs={12}
				md={8}
				sx={{
					alignItems: {
						xs: 'center',
						md: fullVersion ? 'start' : 'center',
					},
				}}
			>
				<Grid
					item
					container
					alignItems='center'
					justifyContent={{ xs: 'center', md: 'start' }}
					dangerouslySetInnerHTML={{
						__html: cleanUpHtml(joomag, {
							ALLOWED_TAGS: ['iframe'],
							ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling', 'autoplay'],
						}),
					}}
				/>
			</Grid>
			<Grid
				item
				container
				flexDirection={'column'}
				xs={12}
				md={4}
				mt={{ xs: 8, md: 0 }}
			>
				<Typography
					sx={{
						textAlign: typography.h4.textAlign,
						fontWeight: 700,
						textTransform: typography.h4.textTransform,
						fontFamily: typography.h4.fontFamily,
						color: palette.orange.main,
						paddingBottom: '16px',
						fontSize: typography.h4.fontSize,
					}}
				>
					{`${content.magazineHeader?.magazine_header} / nr ${content.magazineHeader?.magazine_header_number}`}
				</Typography>
				<Typography
					sx={{
						textAlign: typography.h4.textAlign,
						fontWeight: typography.subtitle2.fontWeight,
						fontFamily: typography.subtitle2.fontFamily,
						color: palette.primary.main,
						paddingBottom: fullVersion ? 0 : '43px',
						fontSize: typography.subtitle2.fontSize,
					}}
				>
					{desc}
				</Typography>
				<Grid
					item
					container
					flexDirection={'column'}
					mt={8}
				>
					<Typography
						sx={{
							textAlign: typography.h4.textAlign,
							fontWeight: 700,
							textTransform: typography.h4.textTransform,
							fontFamily: typography.h4.fontFamily,
							color: palette.primary.main,
							fontSize: typography.h4.fontSize,
						}}
					>
						{fullVersion ? 'CZYTASZ 100% MAGAZYNU' : 'CZYTASZ 20% MAGAZYNU'}
					</Typography>
					<Typography
						sx={{
							textAlign: typography.h4.textAlign,
							fontWeight: typography.subtitle2.fontWeight,
							fontFamily: typography.subtitle2.fontFamily,
							color: palette.primary.main,
							fontSize: typography.subtitle2.fontSize,
						}}
					>
						{fullVersion
							? 'Zapisz się do newslettera, aby kolejne wydanie otrzymać bezpośrednio na Twoją skrzynkę mailową.'
							: 'Zamów prenumeratę aby przeczytać całość obecnego wydania.'}
					</Typography>
					<Divider
						sx={{
							margin: '24px 0',
							backgroundColor: palette.orange.main,
							borderBottomWidth: 1,
							borderColor: 'rgba(0, 0, 0, 0)',
						}}
					/>
					<Box textAlign='left'>
						<Link href={fullVersion ? '/#newsletter' : '/o-czasopismie/zamow-prenumerate'}>
							<MainButton
								title={fullVersion ? 'Dołącz do newslettera' : 'Zamów prenumerate'}
								color={palette.primary.light}
								borderColor={palette.primary.main}
								backgroundColor={palette.primary.main}
								bgColorHover={palette.orange.main}
								padding='16px 24px'
							/>
						</Link>
					</Box>
				</Grid>
			</Grid>
		</Box>
	);
};

export default MagazineViewDescription;
