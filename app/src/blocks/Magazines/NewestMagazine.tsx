import { Box, useTheme, Typography, Link, styled } from '@mui/material';
import { cleanUpHtml, getRelativeLink } from '@/utils/string-tools';

type Props = {
	content: any;
};

const StyledContent = styled(Box)({
	p: {
		margin: '0 0',
	},
});

const NewestMagazine = ({ content }: Props) => {
	const { palette, typography } = useTheme();
	const clean: any = cleanUpHtml(content.magazine[0].acf.magazine_title);
	return (
		<Box
			sx={{
				padding: {
					xs: '34px 0 40px',
					sm: '64px 28px 40px',
					lg: '64px 8.5% 40px',
				},
			}}
		>
			<Link
				display='flex'
				gap='24px'
				sx={{ flexDirection: { xs: 'column', sm: 'row' } }}
				href={getRelativeLink(
					content.magazine[0].post_name && '/o-czasopismie/wszystkie-wydania/' + content.magazine[0].post_name,
				)}
				underline='none'
			>
				<Box
					component='img'
					alt={content.magazine[0].acf.magazine_img.alt}
					src={content.magazine[0].acf.magazine_img.url}
					sx={{
						height: { xs: '340px', sm: '365px' },
						width: { xs: '240px', sm: '272px' },
						margin: { xs: '0 auto', sm: '0' },
					}}
				></Box>
				<Box sx={{ paddingLeft: { xs: '24px', sm: '0' }, paddingRight: { xs: '24px', sm: '0' } }}>
					<Typography
						sx={{
							textAlign: typography.h4.textAlign,
							fontWeight: 700,
							textTransform: typography.h4.textTransform,
							fontFamily: typography.h4.fontFamily,
							color: palette.orange.main,
							fontSize: typography.h4.fontSize,
						}}
					>
						Najnowsze wydanie
					</Typography>
					<StyledContent
						sx={{
							textAlign: typography.h4.textAlign,
							fontWeight: typography.h3.fontWeight,
							textTransform: typography.h3.textTransform,
							fontFamily: typography.h4.fontFamily,
							color: palette.primary.main,
							paddingBottom: '24px',
							fontSize: {
								xs: typography.h4.fontSize,
								sm: typography.h3.fontSize,
							},
						}}
						dangerouslySetInnerHTML={{
							__html: clean,
						}}
					></StyledContent>
					<Typography
						sx={{
							textAlign: typography.h4.textAlign,
							fontWeight: typography.subtitle2.fontWeight,
							fontFamily: typography.subtitle2.fontFamily,
							color: palette.primary.main,
							paddingBottom: { xs: '0', sm: '43px' },
							fontSize: typography.subtitle2.fontSize,
						}}
					>
						{content.magazine[0].post_excerpt}
					</Typography>
				</Box>
			</Link>
		</Box>
	);
};

export default NewestMagazine;
