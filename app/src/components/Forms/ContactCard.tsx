import React from 'react';
import { Typography, Grid, Box, Divider, Link, useTheme } from '@mui/material';
import theme from '@/styles/theme';
import MailIcon from '@/ui/icons/MailIcon';
import PhoneIcon from '@/ui/icons/PhoneIcon';
import LinkedInIcon from '@/ui/icons/LinkedInIcon';

type Props = {
	person: any;
	isLast: boolean;
};

const dividerElement: any = (
	<Divider
		sx={{
			width: '60%',
			borderBottomWidth: 1,
			backgroundColor: 'secondary.main',
			[theme.breakpoints.down('md')]: {
				width: '90%',
			},
		}}
	/>
);

const ContactCard = ({ person, isLast }: Props) => {
	const { palette } = useTheme();

	return (
		<>
			<Box
				display={'flex'}
				alignItems={'center'}
				sx={{
					[theme.breakpoints.down('md')]: {
						width: '100%',
						flexDirection: 'column',
						textAlign: 'center',
					},
				}}
			>
				{person.img.url ? (
					<Box
						component={'img'}
						src={person.img.url}
						alt={person.img.alt}
						sx={{ width: '272px', height: '272px', objectFit: 'cover', border: `1px solid ${palette.secondary.main}` }}
					/>
				) : (
					''
				)}

				<Grid
					display={'flex'}
					flexDirection={'column'}
					justifyContent={'space-between'}
					gap={'40px'}
					pl={'24px'}
					pt={'24px'}
				>
					<Box>
						{person.job && (
							<Typography
								variant='body1'
								color={'secondary'}
								fontWeight={'600'}
								fontSize={'18px'}
								textTransform={'uppercase'}
							>
								{person.job}
							</Typography>
						)}
						{person.name && (
							<Typography
								variant='body1'
								color={'primary'}
								fontWeight={'500'}
								fontSize={'18px'}
								textTransform={'capitalize'}
							>
								{person.name}
							</Typography>
						)}
					</Box>
					<Box
						display={'flex'}
						flexDirection={'column'}
						gap={'10px'}
						sx={{
							[theme.breakpoints.down('md')]: {
								textAlign: 'center',
							},
						}}
					>
						{person.email && (
							<Typography
								variant='body1'
								display={'flex'}
								alignItems={'center'}
								gap={'5px'}
								fontSize={'16px'}
								fontWeight={'400'}
								onClick={() => (window.location.href = 'mailto:' + person.email)}
								sx={{
									width: { xs: 'min-content', sm: 'auto' },
									textDecoration: 'underline',
									'&:hover': { cursor: 'pointer', color: palette.secondary.main },
								}}
							>
								<MailIcon />
								{person.email}
							</Typography>
						)}
						{person.phone && (
							<Typography
								variant='body1'
								display={'flex'}
								alignItems={'center'}
								gap={'5px'}
								fontSize={'16px'}
								fontWeight={'400'}
								onClick={() => (window.location.href = 'tel:' + person.phone)}
								sx={{
									textDecoration: 'underline',
									'&:hover': { cursor: 'pointer', color: palette.secondary.main },
								}}
							>
								<PhoneIcon />
								{person.phone}
							</Typography>
						)}
					</Box>
					{person.linkedin ? (
						<Link
							href={person.linkedin}
							rel='noopener'
							target='_blank'
							width={'24px'}
							display={'flex'}
							sx={{
								justifyContent: { xs: 'center', md: 'left' },
								width: { xs: '100%', md: 'unset' },
								'&:hover *': {
									fill: 'secondary.main',
								},
							}}
						>
							<LinkedInIcon />
						</Link>
					) : (
						''
					)}
				</Grid>
			</Box>
			{!isLast ? dividerElement : ''}
		</>
	);
};

export default ContactCard;
