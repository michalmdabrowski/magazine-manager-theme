import React from 'react';
import { Box, Divider, Grid, Link, Typography, useTheme } from '@mui/material';
import theme from '@/styles/theme';
import Head from 'next/head';
import InstagramIcon from '@/ui/icons/InstagramIcon';
import LinkedInIcon from '@/ui/icons/LinkedInIcon';
import TwitterIcon from '@/ui/icons/TwitterIcon';
import FacebookIcon from '@/ui/icons/FacebookIcon';
import ContactCard from '@/components/Forms/ContactCard';
import ContactForm from '@/components/Forms/ContactForm';
import Settings from '@/model/Settings';
import { getSettings } from '@/web/content-api';
import Breadcrumbs from '@/components/Header/Breadcrumbs';
import { cleanUpHtml } from '@/utils/string-tools';
import CustomHead from '@/layout/CustomHead';

type Props = {
	settingsData: any;
};

export default function Contact({ settingsData }: Props) {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const settings = Settings.fromApiResponse(settingsData);
	const { palette } = useTheme();

	const canonical = appUrl + '/kontakt';

	const metaTags = {
		title: 'Kontakt z redakcją',
		description: 'Kontakt z redakcją',
		image: '',
		slug: '/kontakt',
	};

	const clean: any = cleanUpHtml(settings.header);

	const createAddress = () => {
		const street = settings.street ? (settings.street !== '' ? settings.street : '') : '';
		const number = settings.number ? (settings.number !== '' ? settings.number : '') : '';
		const zipCode = settings.postCode ? (settings.postCode !== '' ? settings.postCode : '') : '';
		const city = settings.city ? (settings.city !== '' ? settings.city : '') : '';
		return (
			<>
				{street} {number}
				<br /> {zipCode} {city}
			</>
		);
	};

	const pageGrand = {
		page: {
			post_name: 'kontakt',
			post_title: 'kontakt',
		},
	};

	return (
		<>
			<CustomHead
				pageTitle={'Kontakt z redakcją'}
				canonical={canonical}
				description={'Kontakt z redakcją'}
				metaTags={metaTags}
			/>
			<main>
				<Grid
					container
					justifyContent={'center'}
				>
					<Breadcrumbs
						page={false}
						pageParent={false}
						pageGrand={pageGrand}
					/>
					<Grid
						container
						item
						xs={12}
						lg={10}
						sx={{
							p: '40px 0 80px 0',
							height: 'auto',
							[theme.breakpoints.down('lg')]: {
								p: '40px 26px 80px 26px',
							},
						}}
					>
						<Grid
							sx={{
								width: '100%',
								display: 'flex',
								justifyContent: 'space-between',
								[theme.breakpoints.down('md')]: {
									flexDirection: 'column',
								},
							}}
						>
							<Box
								width={'50%'}
								sx={{
									[theme.breakpoints.down('md')]: {
										width: '100%',
									},
								}}
							>
								<Box
									sx={{
										fontWeight: '500',
										fontSize: '36px',
										color: 'primary',
										textTransform: 'uppercase',
										[theme.breakpoints.down('md')]: {
											fontSize: '30px',
											mb: '30px',
										},
									}}
									dangerouslySetInnerHTML={{
										__html: clean,
									}}
								/>
								<Divider
									sx={{
										borderBottomWidth: 2,
										backgroundColor: 'secondary.light',
										mt: '40px',
										[theme.breakpoints.down('md')]: {
											display: 'none',
										},
									}}
								/>
							</Box>
							<ContactForm agreementsText={settings.contactAgreements} />
						</Grid>
					</Grid>
				</Grid>
				<Grid
					container
					alignItems={'center'}
					flexDirection={'column'}
				>
					<Grid
						container
						item
						xs={12}
						lg={10}
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'flex-start',
							p: { md: '0px 26px 80px', lg: '0px 0 80px' },
							gap: '64px',
							[theme.breakpoints.down('md')]: {
								p: '0px 26px 80px',
								alignItems: 'center',
							},
						}}
					>
						{settings.contactHeader && (
							<Typography
								component={'h2'}
								variant={'h1'}
								sx={{
									width: '100%',
									textAlign: 'left',
									[theme.breakpoints.down('md')]: {
										fontSize: '30px',
									},
								}}
							>
								{settings.contactHeader}
							</Typography>
						)}
						{settings.contactPerson.map((item: any, index: number) => {
							let isLast = index === settings.contactPerson.length - 1;
							return (
								<ContactCard
									key={index}
									person={item}
									isLast={isLast}
								/>
							);
						})}
					</Grid>
				</Grid>
				<Grid
					display={'grid'}
					gridTemplateColumns={{ xs: '1fr .2fr 1fr', md: 'repeat(3, 1fr)' }}
				>
					<Box
						display={'flex'}
						justifyContent={'center'}
						alignItems={'center'}
						flexDirection={'column'}
						gap={'15px'}
						borderTop={1}
						borderRight={1}
						borderColor={'customColors.grey'}
						gridArea={'1/1/2/2'}
						pt={'24px'}
					>
						{settings.company && settings.company !== '' && (
							<Typography
								variant='h5'
								fontWeight={'600'}
								fontSize={'18px'}
								sx={{
									textTransform: 'uppercase',
									[theme.breakpoints.down('md')]: {
										fontSize: '16px',
									},
								}}
							>
								{settings.company}
							</Typography>
						)}
						<Typography
							variant='body1'
							paragraph
							textAlign={'center'}
							fontSize={'18px'}
							fontWeight={'400'}
						>
							{createAddress()}
						</Typography>
					</Box>
					<Box
						display={'flex'}
						justifyContent={'center'}
						alignItems={'center'}
						gap={'40px'}
						borderTop={1}
						borderRight={1}
						borderColor={'customColors.grey'}
						gridArea={'1/2/2/3'}
						sx={{
							[theme.breakpoints.down('md')]: {
								gap: '20px',
								flexDirection: 'column',
								p: '5px 10px',
							},
						}}
					>
						{settings.instagram && settings.instagram !== '' && (
							<Link
								href={settings.instagram}
								rel='noopener'
								target='_blank'
								width={'24px'}
								display={'flex'}
								sx={{
									'&:hover *': {
										fill: palette.secondary.main,
									},
								}}
							>
								<InstagramIcon />
							</Link>
						)}
						{settings.linkedin && settings.linkedin !== '' && (
							<Link
								href={settings.linkedin}
								rel='noopener'
								target='_blank'
								width={'24px'}
								display={'flex'}
								sx={{
									'&:hover *': {
										fill: palette.secondary.main,
									},
								}}
							>
								<LinkedInIcon />
							</Link>
						)}
						{settings.twitter && settings.twitter !== '' && (
							<Link
								href={settings.twitter}
								rel='noopener'
								target='_blank'
								width={'24px'}
								display={'flex'}
								sx={{
									'&:hover *': {
										fill: palette.secondary.main,
									},
								}}
							>
								<TwitterIcon />
							</Link>
						)}
						{settings.facebook && settings.facebook !== '' && (
							<Link
								href={settings.facebook}
								rel='noopener'
								target='_blank'
								width={'24px'}
								display={'flex'}
								sx={{
									'&:hover *': {
										fill: palette.secondary.main,
									},
								}}
							>
								<FacebookIcon />
							</Link>
						)}
					</Box>
					<Box
						display={'flex'}
						justifyContent={'center'}
						alignItems={'center'}
						flexDirection={'column'}
						borderTop={1}
						borderColor={'customColors.grey'}
						gridArea={'1/3/2/4'}
						sx={{
							[theme.breakpoints.down('md')]: {
								p: '0px 5px',
							},
						}}
					>
						{settings.nip && settings.nip !== '' && (
							<Box>
								<Typography
									variant='body1'
									component={'span'}
									fontWeight={'600'}
									fontSize={'18px'}
								>
									NIP:
								</Typography>
								<Typography
									variant='body1'
									component={'span'}
									fontWeight={'500'}
									fontSize={'18px'}
								>
									{' ' + settings.nip}
								</Typography>
							</Box>
						)}
						{settings.regon && settings.regon !== '' && (
							<Box>
								<Typography
									variant='body1'
									component={'span'}
									fontWeight={'600'}
									fontSize={'18px'}
								>
									REGON:
								</Typography>
								<Typography
									variant='body1'
									component={'span'}
									fontWeight={'500'}
									fontSize={'18px'}
								>
									{' ' + settings.regon}
								</Typography>
							</Box>
						)}
					</Box>
				</Grid>
			</main>
		</>
	);
}

export async function getStaticProps() {
	const settingsData = await getSettings();

	return {
		props: {
			settingsData,
		},
	};
}
