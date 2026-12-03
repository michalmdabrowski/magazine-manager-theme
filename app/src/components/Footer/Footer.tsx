import NextLink from 'next/link';
import { Link, useTheme, styled, Grid, Typography, Box } from '@mui/material';
import LocationIcon from '@/ui/icons/LocationIcon';
import MailIcon from '@/ui/icons/MailIcon';
import PhoneIcon from '@/ui/icons/PhoneIcon';
import { getRelativeLink } from '@/utils/string-tools';
import InstagramIcon from '@/ui/icons/InstagramIcon';
import LinkedInIcon from '@/ui/icons/LinkedInIcon';
import TwitterIcon from '@/ui/icons/TwitterIcon';
import FacebookIcon from '@/ui/icons/FacebookIcon';
import { useRouter } from 'next/router';

type Props = {
	footer: any;
};

const LinkStyled = styled(NextLink)(({ theme }) => ({
	position: 'relative',
	color: 'black',
	fontWeight: 400,
	flex: '1 0 30%',
	lineHeight: '20px',
	textTransform: 'uppercase',
	// padding: '0 20px',
	textDecoration: 'none',
	borderRadius: '50px',
	transition: 'all .1s ease',
	[theme.breakpoints.down('lg')]: {
		fontSize: '16px',
	},
	[theme.breakpoints.up('lg')]: {
		fontSize: '16px',
	},

	'&:hover': {
		fontWeight: 600,
	},
}));

const Footer = ({ footer }: Props) => {
	const theme = useTheme();
	const router = useRouter();

	return (
		<Grid
			component={'footer'}
			container
			justifyContent={'center'}
			sx={{
				backgroundColor: theme.palette.customColors.main,
				marginTop: router.pathname === '/' ? { xs: '40px', lg: '80px' } : '',
			}}
		>
			<Grid
				container
				item
				xs={12}
				lg={10}
				pt={'40px'}
				flexDirection={{ xs: 'column', sm: 'row' }}
				flexWrap={{ xs: 'nowrap', sm: 'wrap' }}
				sx={{ borderBottom: `1px solid ${theme.palette.customColors.grey}` }}
				px={{ xs: '26px', lg: 0 }}
			>
				<Grid
					item
					xs={12}
					sm={6}
					pb={'40px'}
					sx={{
						display: 'flex',
						flexDirection: 'column',
						gap: '24px',
						borderRight: { xs: 'none', sm: `1px solid ${theme.palette.customColors.grey}` },
					}}
					pr={1}
				>
					<Typography
						component={'h6'}
						variant={'h5'}
						sx={{ fontWeight: 600 }}
					>
						Kontakt
					</Typography>
					{footer.street && footer.number && footer.postCode && footer.city && (
						<Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
							<LocationIcon />
							<Typography
								variant={'body2'}
								color={theme.palette.primary.main}
							>
								{footer.street + ' ' + footer.number + ', ' + footer.postCode + ' ' + footer.city}
							</Typography>
						</Box>
					)}
					{footer.email && (
						<Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
							<MailIcon />
							<Typography
								variant={'body2'}
								sx={{ '&:hover': { cursor: 'pointer' } }}
								color={theme.palette.primary.main}
								onClick={() => (window.location.href = 'mailto:' + footer.email)}
							>
								{footer.email}
							</Typography>
						</Box>
					)}
					{footer.phone && (
						<Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
							<PhoneIcon />
							<Typography
								variant={'body2'}
								sx={{ '&:hover': { cursor: 'pointer' } }}
								color={theme.palette.primary.main}
								onClick={() => (window.location.href = 'tel:' + footer.phone)}
							>
								{footer.phone}
							</Typography>
						</Box>
					)}
				</Grid>
				<Grid
					item
					pb={'40px'}
					xs={12}
					sm={5}
					ml={{ xs: 0, sm: '6dvw' }}
					sx={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
				>
					<Typography
						component={'h6'}
						variant={'h5'}
						sx={{ fontWeight: 600 }}
					>
						Menu
					</Typography>
					<Grid
						item
						sx={{ display: { xs: 'block', md: 'flex' }, justifyContent: 'center' }}
					>
						<Box
							sx={{
								display: 'flex',
								width: '100%',
								flexDirection: { xs: 'column', md: 'row' },
								flexWrap: { xs: 'nowrap', md: 'wrap' },
								rowGap: '24px',
								columnGap: '12px',
							}}
						>
							{footer.menu.length > 0 &&
								footer.menu.map((item: any, index: number) => {
									return (
										<LinkStyled
											key={index}
											href={getRelativeLink(item.menu.url)}
											target={item.menu.target}
										>
											{item.menu.title}
										</LinkStyled>
									);
								})}
						</Box>
					</Grid>
				</Grid>
			</Grid>
			<Grid
				container
				item
				xs={12}
				lg={10}
				justifyContent={'space-between'}
				alignItems={'center'}
				sx={{
					flexDirection: { xs: 'column', md: 'row' },
					gap: { xs: '30px', md: 0 },
					flexWrap: { xs: 'nowrap', md: 'wrap' },
				}}
				py={{ xs: '40px', md: '24px' }}
				px={{ xs: '26px', lg: 0 }}
			>
				<Grid item>
					{footer.logo.url && (
						<Box
							component={NextLink}
							sx={{ display: 'flex', alignItems: 'center' }}
							href={'/'}
							aria-label={'Logo link'}
						>
							<Box
								component={'img'}
								src={footer.logo.url}
								alt={'Logo'}
								sx={{ maxWidth: '140px', width: '100%', objectFit: 'cover' }}
							/>
						</Box>
					)}
				</Grid>
				<Grid
					item
					sx={{ display: 'flex', justifyContent: 'center', gap: '40px', flex: { xs: 'none', md: '1 0 67%' } }}
					mr={{ xs: 0, md: '-137px' }}
				>
					{footer.instagram && (
						<Link
							href={footer.instagram}
							rel='noopener'
							target='_blank'
							width={'24px'}
							display={'flex'}
							sx={{ '& *': { fill: theme.palette.secondary.main }, '&:hover *': { fill: theme.palette.primary.main } }}
						>
							<InstagramIcon />
						</Link>
					)}
					{footer.linkedin && (
						<Link
							href={footer.linkedin}
							rel='noopener'
							target='_blank'
							width={'24px'}
							display={'flex'}
							sx={{ '& *': { fill: theme.palette.secondary.main }, '&:hover *': { fill: theme.palette.primary.main } }}
						>
							<LinkedInIcon />
						</Link>
					)}
					{footer.twitter && (
						<Link
							href={footer.twitter}
							rel='noopener'
							target='_blank'
							width={'24px'}
							display={'flex'}
							sx={{ '& *': { fill: theme.palette.secondary.main }, '&:hover *': { fill: theme.palette.primary.main } }}
						>
							<TwitterIcon />
						</Link>
					)}
					{footer.facebook && (
						<Link
							href={footer.facebook}
							rel='noopener'
							target='_blank'
							width={'24px'}
							display={'flex'}
							sx={{ '& *': { fill: theme.palette.secondary.main }, '&:hover *': { fill: theme.palette.primary.main } }}
						>
							<FacebookIcon />
						</Link>
					)}
				</Grid>
				<Grid item>
					{footer.copyrightLink && (
						<Link
							href={footer.copyrightLink}
							sx={{ textDecoration: 'none' }}
						>
							<Typography sx={{ fontSize: '14px' }}>{footer.copyright}</Typography>
						</Link>
					)}
				</Grid>
			</Grid>
			{footer.copyright_2 && (
				<Grid
					container
					item
					xs={12}
					lg={10}
					pb={'40px'}
					justifyContent={'center'}
					flexWrap={{ xs: 'nowrap', sm: 'wrap' }}
					sx={{ borderBottom: `1px solid ${theme.palette.customColors.grey}` }}
					px={{ xs: '26px', lg: 0 }}
				>
					<Typography sx={{ fontSize: '14px' }}>{footer.copyright_2}</Typography>
				</Grid>
			)}
		</Grid>
	);
};

export default Footer;
