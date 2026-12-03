import CustomHead from '@/layout/CustomHead';
import { Box, Button, Grid, Typography } from '@mui/material';
import theme from '@/styles/theme';
import NextLink from 'next/link';
import ButtonLine from '@/ui/icons/ButtonLine';
import React from 'react';

export default function Verification() {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';

	const canonical = appUrl + '/404';

	const metaTags = {
		title: '404',
		description: 'Strona 404',
		image: '',
		slug: '/404',
	};

	return (
		<>
			<CustomHead
				pageTitle={'404'}
				canonical={canonical}
				description={'Strona 404'}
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
						<Typography variant={'h4'}>Ups! Nie znaleźliśmy strony, której szukasz. </Typography>
						<Typography variant={'body1'}>
							Skorzystaj z wyszukiwania na stronie lub przejdź do strony głównej.
						</Typography>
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
