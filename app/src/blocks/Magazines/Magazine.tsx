import { cleanUpHtml, getRelativeLink } from '@/utils/string-tools';
import { Grid, Link, useTheme, Box, styled } from '@mui/material';

type Props = {
	magazine: any;
};

const StyledContent = styled(Box)({
	p: {
		margin: '0 0',
	},
});

const Magazine = ({ magazine }: Props) => {
	const { typography, palette } = useTheme();
	return (
		<>
			{magazine.map((card: any, key: number) => (
				<Grid
					item
					key={key}
				>
					<Link
						gap='24px'
						href={getRelativeLink(card.post_name && '/o-czasopismie/wszystkie-wydania/' + card.post_name)}
						underline='none'
					>
						<Box
							component='img'
							alt={card.acf.magazine_img.alt}
							src={card.acf.magazine_img.url}
							sx={{ height: { xs: '350px', sm: '365px' }, width: '100%' }}
						></Box>
						<StyledContent
							sx={{
								textAlign: typography.h5.textAlign,
								fontWeight: typography.h5.fontWeight,
								textTransform: typography.h4.textTransform,
								fontFamily: typography.h4.fontFamily,
								color: palette.primary.main,
								paddingBottom: '24px',
								fontSize: { xs: typography.subtitle2.fontSize, sm: typography.h5.fontSize },
							}}
							dangerouslySetInnerHTML={{
								__html: cleanUpHtml(card.acf.magazine_title),
							}}
						></StyledContent>
					</Link>
				</Grid>
			))}
		</>
	);
};

export default Magazine;
