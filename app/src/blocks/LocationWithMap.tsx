import { Box, Grid, Link, Typography, useTheme } from '@mui/material';
import slugify from 'slugify';

type Props = {
	content: any;
};

const LocationWithMap = ({ content }: Props) => {
	const { breakpoints } = useTheme();

	return (
		<Grid
			id={slugify(content.title)}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				p={'64px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'32px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '64px 26px 40px',
					},
				}}
			>
				{content.title_above_section ? (
					<Typography
						variant={'h1'}
						sx={{ textTransform: 'uppercase', overflowWrap: 'break-word' }}
					>
						{content.title_above_section}
					</Typography>
				) : (
					''
				)}
				<Box
					display={'flex'}
					justifyContent={'space-between'}
					gap={'24px'}
					sx={{
						[breakpoints.down('md')]: {
							flexDirection: 'column',
							justifyContent: 'normal',
							alignItems: 'center',
						},
					}}
				>
					<Box
						width={'50%'}
						alignSelf={'center'}
						sx={{
							[breakpoints.down('md')]: {
								width: '100%',
							},
						}}
					>
						{content.location.address ? (
							<Link
								href={content.location.google_maps_link ? content.location.google_maps_link : ''}
								target={'_blank'}
								fontSize={'24px'}
								fontWeight={'400'}
								lineHeight={'30px'}
							>
								{content.location.address}
							</Link>
						) : (
							''
						)}
					</Box>
					{content.location.embed_google_maps ? (
						<Box
							sx={{
								width: '50%',
								'& iframe': {
									height: 'auto',
									border: 'none',
									aspectRatio: '2/1',
									width: '100%',
								},
								[breakpoints.down('md')]: {
									width: '100%',
								},
							}}
							dangerouslySetInnerHTML={{
								__html: `${content.location.embed_google_maps}`,
							}}
						/>
					) : (
						''
					)}
				</Box>
			</Grid>
		</Grid>
	);
};

export default LocationWithMap;
