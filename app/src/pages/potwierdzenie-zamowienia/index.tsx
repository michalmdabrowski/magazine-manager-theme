import { Box, Button, Grid, Typography } from '@mui/material';
import Head from 'next/head';
import theme from '@/styles/theme';
import ButtonLine from '@/ui/icons/ButtonLine';
import NextLink from 'next/link';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import React, { useContext, useEffect } from 'react';
import StoreContext from '@/store/store-context';
import CustomHead from '@/layout/CustomHead';

export default function Verification() {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const { clearProduct } = useContext(StoreContext);

	const canonical = appUrl + '/potwierdzenie-zamowienia';

	const metaTags = {
		title: 'Potwierdzenie zamówienia',
		description: 'Potwierdzenie zamówienia',
		image: '',
		slug: '/potwierdzenie-zamowienia',
	};

	useEffect(() => {
		clearProduct();
	}, []);

	return (
		<>
			<CustomHead
				pageTitle={'Potwierdzenie zamówienia'}
				canonical={canonical}
				description={'Potwierdzenie zamówienia'}
				metaTags={metaTags}
			/>
			<main>
				<Grid
					container
					justifyContent={'center'}
					alignItems={'center'}
					textAlign={'center'}
					p={'152px 0'}
				>
					<Grid
						container
						justifyContent={'center'}
						alignItems={'center'}
						item
						xs={12}
						textAlign={'center'}
						flexDirection={'column'}
						gap={'40px'}
						sx={{ p: '40px 0', height: 'auto', [theme.breakpoints.down('md')]: { p: '80px 26px' } }}
					>
						<CheckCircleIcon
							color={'success'}
							sx={{ fontSize: '80px' }}
						/>
						<Typography variant={'h4'}>Dziękujemy za złożenie zamówienia!</Typography>
						<Typography variant={'body1'}>Sprawdź szczegóły w mailu.</Typography>
						<Box
							component={NextLink}
							href={'/'}
							sx={{ textDecoration: 'none', color: 'inherit' }}
						>
							<Button
								variant='outlined'
								type='submit'
								sx={{
									display: 'flex',
									gap: '10px',
									px: '35px',
									border: 1,
									borderColor: 'primary',
									borderRadius: '100px',
									fontSize: '14px',
									textTransform: 'none',
									fontWeight: '500',
									fontFamily: `${theme.typography.body1.fontFamily}`,
									'&:hover': {
										borderColor: 'secondary.main',
										bgcolor: 'transparent',
									},
								}}
							>
								<ButtonLine />
								Przejdź do strony głównej
							</Button>
						</Box>
					</Grid>
				</Grid>
			</main>
		</>
	);
}
