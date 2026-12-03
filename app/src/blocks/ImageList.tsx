import React from 'react';
import { Typography, Grid, Box, Link } from '@mui/material';
import ButtonLine from '@/ui/icons/ButtonLine';
import { getRelativeLink } from '@/utils/string-tools';
import theme from '@/styles/theme';

type Props = {
	content: any;
};

const ImageList = ({ content }: Props) => {
	const logos: any = content.partners_logos;
	const typeText = content?.type ? content?.type : 'h1';
	let counter = 0;

	return (
		<Grid
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				p={{ xs: '64px 26px 40px', lg: '64px 0px 40px' }}
				flexDirection={'column'}
				display={'flex'}
				gap={'40px'}
				sx={{
					[theme.breakpoints.down('lg')]: {
						p: '64px 26px 40px',
					},
				}}
			>
				{content.title ? (
					<Typography
						component={typeText}
						variant={'h1'}
						sx={{ textTransform: 'uppercase' }}
					>
						{content.title}
					</Typography>
				) : (
					''
				)}
				<Box
					display={'flex'}
					flexDirection={'column'}
					alignItems={'center'}
					gap={'80px'}
				>
					<Box
						display={'flex'}
						justifyContent={'space-between'}
						alignItems={'center'}
						flexWrap={'wrap'}
						gap={'125px'}
						width={'100%'}
						rowGap={'64px'}
						p={'0px'}
						sx={{
							[theme.breakpoints.down('lg')]: {
								justifyContent: 'center',
								alignItems: 'center',
								alignContent: 'center',
							},
						}}
					>
						{content.partners_logos
							? logos.map((logo: any, index: number) => {
									counter === 3 ? (counter = 1) : counter++;
									return (
										<Box
											key={index}
											display={'flex'}
											justifyContent={counter === 1 ? 'flex-start' : counter === 2 ? 'center' : 'flex-end'}
											sx={{ flexBasis: '25%' }}
										>
											<Box
												key={index}
												component={'img'}
												src={logo.partner.url}
												alt={logo.partner.alt}
												sx={{
													width: '100%',
													maxWidth: '218px',
													height: 'auto',
													objectFit: 'cover',
												}}
											/>
										</Box>
									);
								})
							: ''}
					</Box>
					{content.button_prenumerata ? (
						<Link
							href={getRelativeLink(content.button_prenumerata.url)}
							target={content.button_prenumerata.target}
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
								fontSize: '16px',
								lineHeight: '20px',
								textTransform: 'none',
								textDecoration: 'none',
								'& *': {
									stroke: `${theme.palette.primary.light}`,
								},
								'&:hover': {
									backgroundColor: `${theme.palette.secondary.main}`,
								},
							}}
						>
							<ButtonLine />
							{content.button_prenumerata.title}
						</Link>
					) : (
						''
					)}
				</Box>
			</Grid>
		</Grid>
	);
};

export default ImageList;
