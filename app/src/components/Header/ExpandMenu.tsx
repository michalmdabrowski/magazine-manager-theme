import NextLink from 'next/link';
import { useTheme, Button, Box, Typography, styled, Grid } from '@mui/material';
import { getMagazineLink, getRelativeLink } from '@/utils/string-tools';

type Props = {
	expandItem: any;
	menu: any;
	show: boolean;
};

const LinkStyled = styled(NextLink)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'flex-start',
	fontWeight: 400,
	width: '100%',
	lineHeight: '20px',
	textTransform: 'uppercase',
	whiteSpace: 'nowrap',
	textDecoration: 'none',
	color: theme.palette.primary.main,
	borderRadius: '50px',
	fontSize: '16px',
	transition: 'all .1s ease',

	'&:hover': {
		fontWeight: 600,
	},
}));

const StyledButton = styled(Button)(({ theme }) => ({
	alignSelf: 'flex-end',
	borderRadius: '40px',
	border: `1px solid ${theme.palette.primary.main}`,
	fontWeight: 500,
	fontSize: '14px',
	fontFamily: 'inherit',
	textTransform: 'none',
	color: theme.palette.primary.main,
	backgroundColor: 'white',
	whiteSpace: 'nowrap',
	transition: 'all .4s ease',
	padding: 0,
	marginTop: '8px',

	'&:hover': {
		border: `1px solid ${theme.palette.secondary.main}`,
		backgroundColor: 'white',
	},

	'& a': {
		display: 'flex',
		gap: '8px',
		alignItems: 'center',
		borderRadius: '40px',
		textTransform: 'none',
		lineHeight: '20px',
		textDecoration: 'none',
		color: 'inherit',
		[theme.breakpoints.down('lg')]: {
			padding: '8px 10px',
		},
		[theme.breakpoints.up('lg')]: {
			padding: '8px 24px',
		},

		'& span': {
			height: '.5px',
			backgroundColor: theme.palette.primary.main,
			transition: 'all .4s ease',
			[theme.breakpoints.down('lg')]: {
				width: '20px',
			},
			[theme.breakpoints.up('lg')]: {
				width: '40px',
			},
		},
	},
}));

const ExpandMenu = ({ expandItem, menu, show }: Props) => {
	const theme = useTheme();

	return (
		<Grid
			container
			py={{ xs: '12px', lg: '24px' }}
			px={{ xs: '20px', lg: '40px' }}
			justifyContent={'space-between'}
			sx={{
				pointerEvents: `${!show ? 'none' : 'auto'}`,
				display: 'flex',
				zIndex: `${!show ? '-1' : '3'}`,
				opacity: `${!show ? '0' : '1'}`,
				transition: `${show ? 'all .6s ease' : 'none'}`,
				position: 'absolute',
				transform: `${!show ? 'translateY(-50%)' : 'translateY(0)'}`,
				width: 'auto',
				minWidth: `${expandItem?.data ? '48dvw' : 'auto'}`,
				height: `${!show ? '0' : 'auto'}`,
				top: '100%',
				left: 0,
				backgroundColor: `${expandItem ? 'white' : theme.palette.primary.light}`,
			}}
		>
			{expandItem?.data && expandItem?.link && expandItem.link && !expandItem.link.url && (
				<Grid
					item
					xs={5}
					pr={{ xs: '1dvw', lg: '3.5dvw' }}
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'flex-end',
						gap: '8px',
						borderRight: `1px solid ${theme.palette.primary.main}`,
					}}
				>
					<NextLink href={expandItem.magazine ? getMagazineLink(expandItem.link) : getRelativeLink(expandItem.link)}>
						<Box
							component={'img'}
							src={expandItem.data.img?.url || expandItem.data.article_img?.url || expandItem.data.magazine_img?.url}
							sx={{ maxWidth: '210px', minHeight: '180px', width: '100%', objectFit: 'cover', alignSelf: 'flex-end' }}
							alt={expandItem.data.img?.alt || expandItem.data.article_img?.alt}
						></Box>
					</NextLink>
					<Box
						component={NextLink}
						sx={{ textDecoration: 'none' }}
						href={expandItem.magazine ? getMagazineLink(expandItem.link) : getRelativeLink(expandItem.link)}
					>
						<Typography
							variant={'h6'}
							color={theme.palette.primary.main}
							sx={{ fontWeight: 600, textAlign: 'right' }}
						>
							{expandItem.data.title || expandItem.data.article_title}
						</Typography>
					</Box>
					<StyledButton disableRipple>
						<NextLink href={expandItem.magazine ? getMagazineLink(expandItem.link) : getRelativeLink(expandItem.link)}>
							<span></span>
							Zobacz
						</NextLink>
					</StyledButton>
				</Grid>
			)}
			{expandItem?.data && expandItem?.link && expandItem?.link.url && (
				<Grid
					item
					xs={5}
					pr={{ xs: '1dvw', lg: '3.5dvw' }}
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'flex-end',
						gap: '8px',
						borderRight: `1px solid ${theme.palette.primary.main}`,
					}}
				>
					<NextLink
						href={expandItem?.link.url}
						target={expandItem?.link.target}
					>
						<Box
							component={'img'}
							src={expandItem?.data.url}
							sx={{ maxWidth: '210px', minHeight: '180px', width: '100%', objectFit: 'cover', alignSelf: 'flex-end' }}
							alt={expandItem?.data.alt}
						></Box>
					</NextLink>
					<Box
						component={NextLink}
						sx={{ textDecoration: 'none' }}
						href={expandItem?.link.url}
						target={expandItem?.link.target}
					>
						<Typography
							variant={'h6'}
							color={theme.palette.primary.main}
							sx={{ fontWeight: 600, textAlign: 'right' }}
						>
							{expandItem.link.title}
						</Typography>
					</Box>
					<StyledButton disableRipple>
						<NextLink
							href={expandItem?.link.url}
							target={expandItem?.link.target}
						>
							<span></span>
							Zobacz
						</NextLink>
					</StyledButton>
				</Grid>
			)}
			<Grid
				item
				pl={expandItem?.data ? { xs: '1dvw', lg: '3.5dvw' } : 0}
				xs={expandItem?.data ? 7 : 12}
				sx={{
					display: 'flex',
					gap: '24px',
					width: 'auto',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: `${expandItem?.data ? 'center' : 'flex-start'}`,
				}}
			>
				{menu.map((item: any, index: number) => {
					return (
						<LinkStyled
							key={index}
							href={item.url}
						>
							{item.title}
						</LinkStyled>
					);
				})}
			</Grid>
		</Grid>
	);
};

export default ExpandMenu;
