import {
	Box,
	Button,
	Card,
	CardContent,
	CardMedia,
	Divider,
	Grid,
	styled,
	Typography,
	useMediaQuery,
	useTheme,
} from '@mui/material';
import MainButton from '@/ui/MainButton';
import { Fragment, useContext } from 'react';
import StoreContext from '@/store/store-context';
import { useRouter } from 'next/router';
import AuthContext from '@/store/auth-context';
import { cleanUpHtml } from '@/utils/string-tools';
import { loginPage } from '@/store/fixed-routing';
import { WhiteLine } from '@/ui/icons/WhiteLine';

const getIcon = (): any => {
	const app = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';
	switch (app.toLowerCase()) {
		case 'logistic manager':
			return 'url(/images/orangeIcon.svg)';
		case 'transport manager':
			return 'url(/images/blueIcon.svg)';
		case 'production manager':
			return 'url(/images/redIcon.svg)';
		default:
			return 'url(/images/orangeIcon.svg)';
	}
};

const StyledContent = styled(Box)({
	ul: {
		position: 'relative',
		listStyleType: 'none',
	},
	li: {
		paddingBottom: '10px',
		listStyleImage: getIcon(),
	},
});

const StyledLink = styled('a')(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	gap: '4px',
	backgroundColor: theme.palette.primary.main,
	fontWeight: theme.typography.h2.fontWeight,
	fontFamily: theme.typography.h2.fontFamily,
	borderColor: theme.palette.primary.main,
	color: theme.palette.primary.light,
	padding: '15px 30%',
	borderRadius: '40px',
	lineHeight: '20px',
	fontSize: '15px',
	textAlign: 'center',
	textTransform: 'none',
	minWidth: '174px',
	textDecoration: 'none',
	transition: 'all .2s ease',
	'&:hover': {
		backgroundColor: theme.palette.orange.main,
	},
}));

type Props = {
	content: any;
};

const PricingCards = ({ content }: Props) => {
	const router = useRouter();
	const { typography, palette } = useTheme();
	const matches = useMediaQuery('(max-width:340px)');
	const { setProduct } = useContext(StoreContext);
	const { isLoggedIn } = useContext(AuthContext);
	const typeText = content?.type ? content?.type : 'h1';

	const handleOrder = (product: any, tax: number, item: any) => {
		if (isLoggedIn()) {
			setProduct(product, tax);
			router.push('/zamowienie');
		} else {
			router.push(loginPage);
		}
	};

	return (
		<>
			<Typography
				component={typeText}
				margin='0 auto'
				sx={{
					textAlign: 'center',
					fontSize: { xs: '28px', md: typography.h1.fontSize },
					fontWeight: typography.h1.fontWeight,
					textTransform: typography.h1.textTransform,
					fontFamily: typography.h1.fontFamily,
					padding: { xs: '40px 0px', sm: '64px 0px 0px' },
				}}
			>
				{content.products_title}
			</Typography>
			<Grid
				container
				columnSpacing={1}
				sx={{
					padding: {
						xs: '0px 25px 80px',
						sm: '0px 45px 80px',
						md: '64px 5px 80px',
						lg: '64px 104px 80px',
					},
					flexWrap: { xs: 'wrap', md: 'noWrap' },
				}}
			>
				{content.products.map((item: any, i: number) => (
					<Fragment key={i}>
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
									padding: {
										xs: '0px 24px 40px',
										sm: '0px 140px 40px',
										md: '0px 24px 10px',
									},
								}}
							>
								{item.image ? (
									<CardMedia
										sx={{ paddingBottom: '16px' }}
										image={item.image}
										title='Logistics Manager - zdjęcie produktu'
										component='img'
									/>
								) : null}
								<CardContent
									sx={{
										paddingTop: 0,
										paddingLeft: 0,
										paddingBottom: '40px',
									}}
								>
									{item.product?.attributes?.popularne ? (
										<Box
											sx={{
												display: 'inline-flex',
												border: 1,
												color: palette.orange.main,
												padding: '0px 8px',
												marginBottom: '18px',
											}}
										>
											<Typography
												sx={{
													fontSize: typography.h5.fontSize,
													fontWeight: typography.h5.fontWeight,
													fontFamily: typography.h5.fontFamily,
													textAlign: 'left',
													textTransform: typography.h4.textTransform,
												}}
											>
												popularne
											</Typography>
										</Box>
									) : (
										''
									)}
									<Typography
										sx={{
											fontSize: typography.h4.fontSize,
											fontWeight: 700,
											fontFamily: typography.h4.fontFamily,
											textAlign: 'center',
											textTransform: typography.h4.textTransform,
											height: { xs: '80px', md: '100px', lg: '80px' },
											maxWidth: '322px',
											margin: '0 auto',
											marginTop: item.product?.attributes?.popularne ? '0px' : '45px',
										}}
									>
										{item.product?.name}
									</Typography>
									<Typography
										pb={2}
										sx={{
											fontSize: typography.h4.fontSize,
											fontWeight: typography.h4.fontWeight,
											fontFamily: typography.h4.fontFamily,
											textAlign: 'center',
											textTransform: typography.h4.textTransform,
											color: palette.orange.main,
										}}
									>
										{!content.order_link && `${item.product?.regular_price}zł + ${+item?.tax}%vat `}
										{content.order_link &&
											content.links.length &&
											content.links[i].price &&
											`${content.links[i].price}zł + ${+item?.tax}%vat `}
									</Typography>
									<Box
										display='flex'
										justifyContent='center'
										alignItems='center'
									>
										{content.order_link &&
											content.links.length &&
											content.links[i].link.url &&
											content.links[i].link.title && (
												<StyledLink
													href={content.links[i].link.url}
													target={content.links[i].link.target}
												>
													<WhiteLine />
													{content.links[i].link.title}
												</StyledLink>
											)}
										{!content.order_link && (
											<MainButton
												title='Zamów'
												color={palette.primary.light}
												borderColor={palette.primary.main}
												backgroundColor={palette.primary.main}
												bgColorHover={palette.orange.main}
												padding='15px 30%'
												onClick={() => handleOrder(item.product, item.tax, item)}
											/>
										)}
									</Box>
								</CardContent>
								<CardContent
									sx={{
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
									}}
								>
									<StyledContent
										dangerouslySetInnerHTML={{
											__html: cleanUpHtml(item.product?.description),
										}}
									/>
								</CardContent>
							</Card>
							{content.products.length - 1 !== i && (
								<Divider
									sx={{
										display: { xs: 'block', md: 'none' },
										borderColor: 'rgba(0, 0, 0, 0.5)',
										marginBottom: '20px',
									}}
								/>
							)}
						</Grid>
						{content.products.length - 1 !== i && (
							<Divider
								orientation='vertical'
								flexItem
								sx={{ borderColor: 'rgba(0, 0, 0, 0.5)' }}
							/>
						)}
					</Fragment>
				))}
			</Grid>
		</>
	);
};

export default PricingCards;
